import { SCHOOL_CONTACTS } from '../data/almaahiraData';

export interface SalesOverride {
  name: string | null;
  wa: string | null;
}

export function getSalesOverride(): SalesOverride {
  if (typeof window === 'undefined') {
    return { name: null, wa: null };
  }
  const params = new URLSearchParams(window.location.search);
  const rawName = params.get('sales')?.trim() || null;
  const rawWa = params.get('wa')?.replace(/[^0-9]/g, '') || null;
  return {
    name: rawName,
    wa: rawWa && rawWa.length >= 9 ? rawWa : null,
  };
}

export function buildWhatsAppUrl(
  channel: 'putra' | 'putri' | 'mahadaly',
  customTopic?: string
): string {
  const override = getSalesOverride();
  const target = SCHOOL_CONTACTS[channel];
  const phone = override.wa || target.wa;
  const greeting = override.name
    ? `Assalamualaikum Kak ${override.name} (Al-Maahira IIBS Malang),`
    : `Assalamualaikum ${target.label} Al-Maahira IIBS Malang,`;

  const body = customTopic
    ? `${greeting} saya baru melihat brosur digital Al-Maahira dan ingin berkonsultasi mengenai ${customTopic}.`
    : override.name
      ? `${greeting} saya baru melihat brosur digital Al-Maahira dan ingin berkonsultasi mengenai PPDB & rincian biaya.`
      : target.defaultMsg;

  return `https://wa.me/${phone}?text=${encodeURIComponent(body)}`;
}
