/** Logo kampus tujuan alumni di public/kampus/ (dipakai peta kampus & orbit logo). */
export const LOGO_KAMPUS: Record<string, string> = {
  'Kyoto University': 'kyoto.png',
  'Tokyo Int’l Univ.': 'tiu.png',
  'Curtin University': 'curtin.png',
  'Monash University': 'monash.png',
  UB: 'ub.png',
  UM: 'um.png',
  'UIN Malang': 'uin.png',
  UNESA: 'unesa.png',
  ITS: 'its.png',
  UNAIR: 'unair.png',
  UNDIP: 'undip.png',
  UGM: 'ugm.png',
};

export const logoKampusUrl = (nama: string) =>
  LOGO_KAMPUS[nama] ? `${import.meta.env.BASE_URL}kampus/${LOGO_KAMPUS[nama]}` : null;
