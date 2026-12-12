import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { SCHOOL_CONTACTS } from '../data/almaahiraData';
import { buildWhatsAppUrl, getSalesOverride, type Channel } from '../utils/salesContact';
import { track } from '../utils/analytics';

interface ChooserRequest {
  topic?: string;
  section: string;
}

interface ChooserContextValue {
  openChooser: (req: ChooserRequest) => void;
}

const ChooserContext = createContext<ChooserContextValue | null>(null);

export function useContactChooser() {
  const ctx = useContext(ChooserContext);
  if (!ctx) throw new Error('useContactChooser must be used inside <ContactChooserProvider>');
  return ctx;
}

/** Returns a factory of <a> props that open the Putra/Putri chooser instead of navigating. */
export function useChooserLink() {
  const { openChooser } = useContactChooser();
  return (section: string, topic?: string) => ({
    href: '#konsultasi',
    role: 'button' as const,
    'aria-haspopup': 'dialog' as const,
    onClick: (e: React.MouseEvent) => {
      e.preventDefault();
      openChooser({ section, topic });
    },
  });
}

export function ContactChooserProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<ChooserRequest | null>(null);
  const sales = getSalesOverride();

  const openChooser = useCallback((req: ChooserRequest) => {
    setRequest(req);
    track('chooser_open', { section: req.section, topic: req.topic ?? 'umum' });
  }, []);
  const close = useCallback(() => setRequest(null), []);

  useEffect(() => {
    if (!request) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [request, close]);

  const choose = (channel: Channel) => {
    if (!request) return;
    track('wa_click', {
      channel,
      section: request.section,
      topic: request.topic ?? 'umum',
      sales: sales.name ?? '',
    });
    window.open(buildWhatsAppUrl(channel, request.topic), '_blank', 'noopener,noreferrer');
    close();
  };

  const value = useMemo(() => ({ openChooser }), [openChooser]);

  const options: { channel: Channel; title: string; desc: string }[] = [
    {
      channel: 'putra',
      title: 'Calon Santri Putra',
      desc: sales.name ? `Chat ${sales.name}` : `${SCHOOL_CONTACTS.putra.label} · ${SCHOOL_CONTACTS.putra.display}`,
    },
    {
      channel: 'putri',
      title: 'Calon Santri Putri',
      desc: sales.name ? `Chat ${sales.name}` : `${SCHOOL_CONTACTS.putri.label} · ${SCHOOL_CONTACTS.putri.display}`,
    },
  ];

  return (
    <ChooserContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {request && (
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
              className="chooser__panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="chooser-title"
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="chooser__head">
                <div>
                  <p className="eyebrow">KONSULTASI PPDB · WHATSAPP</p>
                  <h3 id="chooser-title" className="chooser__title">
                    Untuk calon santri putra atau putri?
                  </h3>
                </div>
                <button type="button" className="chooser__close" aria-label="Tutup" onClick={close}>
                  <X size={18} />
                </button>
              </div>

              <div className="chooser__options">
                {options.map((opt, i) => (
                  <motion.button
                    key={opt.channel}
                    type="button"
                    className="chooser__option"
                    onClick={() => choose(opt.channel)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    autoFocus={i === 0}
                    id={`chooser-${opt.channel}`}
                  >
                    <span>
                      <span className="chooser__option-title">{opt.title}</span>
                      <span className="chooser__option-desc">{opt.desc}</span>
                    </span>
                    <span className="chooser__option-icon" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </motion.button>
                ))}
              </div>

              <p className="chooser__foot">
                Admin terpisah agar jawaban sesuai asrama. Info program beasiswa musyrifah?{' '}
                <button type="button" className="chooser__link" onClick={() => choose('mahadaly')}>
                  Hubungi Ma&apos;had Aly
                </button>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ChooserContext.Provider>
  );
}
