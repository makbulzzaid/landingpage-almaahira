import { SCHOOL_CONTACTS } from '../data/almaahiraData';
import { track } from './analytics';

export type Channel = 'putra' | 'putri' | 'mahadaly';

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

export function buildWhatsAppUrl(channel: Channel, customTopic?: string): string {
  const override = getSalesOverride();
  const target = SCHOOL_CONTACTS[channel];
  const phone = override.wa || target.wa;
  const forWhom =
    override.name && channel !== 'mahadaly'
      ? ` untuk calon santri ${channel === 'putra' ? 'Putra' : 'Putri'}`
      : '';
  const greeting = override.name
    ? `Assalamualaikum Kak ${override.name} (Al-Maahira IIBS Malang),`
    : `Assalamualaikum ${target.label} Al-Maahira IIBS Malang,`;

  const body = customTopic
    ? `${greeting} saya baru melihat brosur digital Al-Maahira dan ingin berkonsultasi mengenai ${customTopic}${forWhom}.`
    : override.name
      ? `${greeting} saya baru melihat brosur digital Al-Maahira dan ingin berkonsultasi mengenai PPDB & rincian biaya${forWhom}.`
      : target.defaultMsg;

  return `https://wa.me/${phone}?text=${encodeURIComponent(body)}`;
}

/** Spread onto an <a> for a tracked, direct WhatsApp link. */
export function waLinkProps(channel: Channel, section: string, topic?: string) {
  return {
    href: buildWhatsAppUrl(channel, topic),
    target: '_blank',
    rel: 'noopener noreferrer',
    onClick: () =>
      track('wa_click', { channel, section, topic: topic ?? 'umum', sales: getSalesOverride().name ?? '' }),
  };
}

/** Spread onto an <a> for a tracked link to the official online registration portal. */
export function daftarLinkProps(section: string) {
  return {
    href: SCHOOL_CONTACTS.ppdbPortal,
    target: '_blank',
    rel: 'noopener noreferrer',
    onClick: () => track('daftar_click', { section, sales: getSalesOverride().name ?? '' }),
  };
}
