import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import QRCode from 'qrcode';
import { Check, Copy, Download, Presentation, QrCode, Share2, X } from 'lucide-react';
import { getSalesOverride } from '../utils/salesContact';
import { track } from '../utils/analytics';

interface SalesToolkitContextValue {
  openToolkit: (tab?: 'qr' | 'pitch') => void;
}

const SalesToolkitContext = createContext<SalesToolkitContextValue | null>(null);

export function useSalesToolkit() {
  const ctx = useContext(SalesToolkitContext);
  if (!ctx) throw new Error('useSalesToolkit must be used inside <SalesToolkitProvider>');
  return ctx;
}

const PITCH_JUMPS = [
  { label: 'Profil Al-Maahira', href: '#profil', hint: 'Visi, Misi, Akreditasi' },
  { label: 'Kenapa Al-Maahira', href: '#kenapa', hint: 'Masalah & Solusi' },
  { label: 'Prestasi Nyata', href: '#prestasi', hint: '1.380+ Medali' },
  { label: 'Alumni PTN & PTLN', href: '#alumni', hint: '86,16% Angk. 3' },
  { label: 'Pilar Kurikulum', href: '#kurikulum', hint: 'Tahfidz & Akademik' },
  { label: 'Kalender PPDB', href: '#kalender', hint: 'Sistem Indent' },
  { label: 'Sebaran Santri', href: '#sebaran', hint: '1.626 Santri' },
  { label: 'Jenjang & Biaya', href: '#biaya', hint: 'SMP / SMA / Takhasus' },
  { label: 'Jadwal & Aturan Asrama', href: '#asrama', hint: '03.00–22.00' },
  { label: 'Lokasi & Peta Kampus', href: '#lokasi', hint: '8 mnt Exit Tol' },
  { label: 'Cara Daftar & Indent', href: '#daftar', hint: '4 Langkah' },
  { label: 'FAQ Orang Tua', href: '#faq', hint: 'HP, Kunjungan, dll' },
];

function normalizeIndonesianPhone(raw: string): string {
  const digits = raw.replace(/[^0-9]/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

export function buildShareWhatsAppUrl(url: string, salesName?: string | null): string {
  const intro = salesName
    ? `Assalamualaikum Bapak/Ibu, saya ${salesName} dari Al-Maahira IIBS Malang.`
    : 'Assalamualaikum Bapak/Ibu, berikut brosur digital resmi Al-Maahira IIBS Malang.';
  const text = `${intro}\n\nSilakan lihat profil lengkap SMP & SMA Akreditasi A, prestasi alumni, jadwal asrama, cara daftar sistem indent, serta FAQ orang tua di sini:\n${url}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function SalesToolkitProvider({ children }: { children: ReactNode }) {
  const initialSales = getSalesOverride();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'qr' | 'pitch'>('qr');
  const [salesName, setSalesName] = useState(initialSales.name ?? '');
  const [salesWa, setSalesWa] = useState(initialSales.wa ?? '');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const openToolkit = useCallback((initialTab: 'qr' | 'pitch' = 'qr') => {
    setTab(initialTab);
    setOpen(true);
    track('sales_toolkit_open', { tab: initialTab });
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) close();
      if (
        e.shiftKey &&
        e.key.toLowerCase() === 's' &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        openToolkit('qr');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close, openToolkit]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const generatedUrl = useMemo(() => {
    if (typeof window === 'undefined') return 'https://makbulzzaid.github.io/landingpage-almaahira/';
    const base = `${window.location.origin}${window.location.pathname}`;
    const params = new URLSearchParams();
    if (salesName.trim()) params.set('sales', salesName.trim());
    const normalizedWa = normalizeIndonesianPhone(salesWa);
    if (normalizedWa.length >= 9) params.set('wa', normalizedWa);
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
  }, [salesName, salesWa]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    QRCode.toDataURL(generatedUrl, {
      width: 440,
      margin: 2,
      color: { dark: '#0a0a0a', light: '#ffffff' },
    })
      .then((dataUrl) => {
        if (active) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [generatedUrl, open]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
      track('sales_link_copied', { has_sales: Boolean(salesName.trim()) });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    const slug = salesName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'brosur';
    a.href = qrDataUrl;
    a.download = `qr-almaahira-${slug}.png`;
    a.click();
    track('sales_qr_download', { sales: salesName.trim() });
  };

  const handleJump = (href: string) => {
    close();
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const value = useMemo(() => ({ openToolkit }), [openToolkit]);

  return (
    <SalesToolkitContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {open && (
          <motion.div
            className="chooser"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <motion.div
              className="chooser__panel toolkit__panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="toolkit-title"
              initial={{ y: 36, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 36, opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="chooser__head">
                <div>
                  <p className="eyebrow">TOOLKIT SALES &amp; SHARE</p>
                  <h3 id="toolkit-title" className="chooser__title">
                    Link Pribadi, QR &amp; Presentasi
                  </h3>
                </div>
                <button type="button" className="chooser__close" aria-label="Tutup" onClick={close}>
                  <X size={18} />
                </button>
              </div>

              <div className="toolkit__tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'qr'}
                  className={`toolkit__tab ${tab === 'qr' ? 'toolkit__tab--active' : ''}`}
                  onClick={() => setTab('qr')}
                  id="toolkit-tab-qr"
                >
                  <QrCode size={15} />
                  <span>Link &amp; QR Sales</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'pitch'}
                  className={`toolkit__tab ${tab === 'pitch' ? 'toolkit__tab--active' : ''}`}
                  onClick={() => setTab('pitch')}
                  id="toolkit-tab-pitch"
                >
                  <Presentation size={15} />
                  <span>Mode Presentasi</span>
                </button>
              </div>

              {tab === 'qr' ? (
                <div className="toolkit__qr-view">
                  <div className="toolkit__fields">
                    <label className="toolkit__field">
                      <span>Nama Sales / Konsultan (opsional)</span>
                      <input
                        type="text"
                        placeholder="Contoh: Kak Rina"
                        value={salesName}
                        onChange={(e) => setSalesName(e.target.value)}
                        id="toolkit-input-name"
                      />
                    </label>
                    <label className="toolkit__field">
                      <span>Nomor WA Pribadi (opsional)</span>
                      <input
                        type="tel"
                        placeholder="Contoh: 081234567890"
                        value={salesWa}
                        onChange={(e) => setSalesWa(e.target.value)}
                        id="toolkit-input-wa"
                      />
                    </label>
                  </div>

                  <div className="toolkit__preview">
                    {qrDataUrl && (
                      <img
                        src={qrDataUrl}
                        alt="QR Code Brosur Digital Al-Maahira"
                        className="toolkit__qr-img"
                        width={168}
                        height={168}
                      />
                    )}
                    <div className="toolkit__preview-info">
                      <p className="toolkit__url" title={generatedUrl}>
                        {generatedUrl}
                      </p>
                      <p className="toolkit__hint">
                        Scan di pameran / on-spot test atau kirim ke WA orang tua. Semua tombol WA
                        otomatis mengarah ke nomor Anda.
                      </p>
                      <div className="toolkit__actions">
                        <button
                          type="button"
                          className="pill-btn pill-btn--dark pill-btn--sm"
                          onClick={handleCopy}
                          id="toolkit-copy-link"
                        >
                          {copied ? <Check size={14} /> : <Copy size={14} />}
                          <span>{copied ? 'Tersalin!' : 'Salin Link'}</span>
                        </button>
                        <button
                          type="button"
                          className="pill-btn pill-btn--outline-light pill-btn--sm"
                          onClick={handleDownloadQr}
                          id="toolkit-download-qr"
                        >
                          <Download size={14} />
                          <span>Unduh QR</span>
                        </button>
                        <a
                          href={buildShareWhatsAppUrl(generatedUrl, salesName.trim() || null)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill-btn pill-btn--outline-light pill-btn--sm"
                          onClick={() => track('share_wa', { source: 'toolkit' })}
                          id="toolkit-share-wa"
                        >
                          <Share2 size={14} />
                          <span>Bagikan WA</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="toolkit__pitch-grid">
                  {PITCH_JUMPS.map((item) => (
                    <button
                      key={item.href}
                      type="button"
                      className="toolkit__jump"
                      onClick={() => handleJump(item.href)}
                    >
                      <span className="toolkit__jump-label">{item.label}</span>
                      <span className="toolkit__jump-hint">{item.hint}</span>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SalesToolkitContext.Provider>
  );
}
