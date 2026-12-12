import { CAMPUS_IMAGES } from "../assets/images";

export interface CurriculumPillar {
  index: string;
  id: string;
  badges: string[];
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface ScheduleRow {
  time: string;
  title: string;
  subtitle: string;
  tag: string;
  detail: string;
  note: string;
}

export interface EkskulRow {
  category: string;
  name: string;
  level: string;
  type: 'Wajib' | 'Pilihan';
  focus: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  role: string;
  stat: string;
  description: string;
  image: string;
}

export interface ProgramTier {
  id: string;
  badge?: string;
  name: string;
  metric: string;
  metricUnit: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  ctaChannel: 'putra' | 'putri' | 'mahadaly';
  featured?: boolean;
}

export interface OverseasItem {
  id: string;
  dateLabel: string;
  title: string;
  location: string;
  description: string;
  image: string;
}

export interface AchievementPolaroid {
  id: string;
  caption: string;
  year: string;
  metric: string;
  detail: string;
  image: string;
  align: 'left' | 'right' | 'center';
  rotation: number;
}

export interface AlumniBatch {
  id: string;
  batch: string;
  year: string;
  headline: string;
  quote: string;
  universities: string;
  highlightStat: string;
}

export const SCHOOL_CONTACTS = {
  putra: {
    label: 'Admin PPDB Putra',
    display: '0821-2209-0807',
    wa: '6282122090807',
    defaultMsg:
      'Assalamualaikum Admin PPDB Putra Al-Maahira IIBS Malang, saya ingin berkonsultasi mengenai informasi PPDB dan rincian biaya.',
  },
  putri: {
    label: 'Admin PPDB Putri',
    display: '0812-9103-6545',
    wa: '6281291036545',
    defaultMsg:
      'Assalamualaikum Admin PPDB Putri Al-Maahira IIBS Malang, saya ingin berkonsultasi mengenai informasi PPDB dan rincian biaya.',
  },
  mahadaly: {
    label: "Admin Ma'had Aly",
    display: '0815-5589-5922',
    wa: '6281555895922',
    defaultMsg:
      "Assalamualaikum Admin Ma'had Aly Al-Maahira, saya ingin menanyakan informasi program beasiswa pengkaderan musyrifah.",
  },
  email: 'info@al-maahiraiibs.sch.id',
  website: 'https://al-maahiraiibs.sch.id/',
  ppdbPortal: 'https://al-maahiraiibs.sch.id/ppdb.html',
  address:
    'Jl. Raya Karanglo, Perumahan Tirtasani Royal Resort, Karangploso Wetan, Desa Kepuharjo, Kec. Karangploso, Kab. Malang, Jawa Timur',
  accessNote: '~8 menit dari Exit Tol Singosari / Karanglo',
  socials: [
    { label: 'Instagram', handle: '@almaahiraiibsmlg', url: 'https://www.instagram.com/almaahiraiibsmlg/' },
    { label: 'TikTok', handle: '@almaahiraiibsmlg', url: 'https://www.tiktok.com/@almaahiraiibsmlg' },
    { label: 'YouTube', handle: '@AlMaahiraIIBSMalang', url: 'https://www.youtube.com/@AlMaahiraIIBSMalang' },
  ],
};

export const HERO_METRICS = [
  { value: '1.626', label: 'Santri Aktif (Dapodik 2026/2027)' },
  { value: 'A', label: 'Akreditasi SMP & SMA' },
  { value: '86,16%', label: 'Alumni Angkatan 3 lolos PTN & PTLN' },
  { value: '115', label: 'Guru (97%+ Berkualifikasi)' },
];

export const ABOUT_STATEMENT =
  'Berdiri sejak 2019 di bawah Yayasan Pendidikan Tazkiyatun Nafsi Malang — 1.626 santri Putra dan Putri dari Jawa Timur hingga Papua dan Johor, Malaysia bertumbuh bersama dalam pendekatan Friendly Education berbasis Al-Qur’an dan As-Sunnah.';

export const MARQUEE_IMAGES = [
  { src: CAMPUS_IMAGES.heroCampus, caption: 'Kampus Karangploso · Malang' },
  { src: CAMPUS_IMAGES.academicClassroom, caption: 'KBM Akademik · Friendly Learning' },
  { src: CAMPUS_IMAGES.tahfidzHall, caption: 'Halaqoh Tahfidz · 5–30 Juz' },
  { src: CAMPUS_IMAGES.dormSuite, caption: 'Asrama Suite · Putra & Putri Terpisah' },
  { src: CAMPUS_IMAGES.languageLibrary, caption: 'Perpustakaan & Pusat Bahasa' },
  { src: CAMPUS_IMAGES.scienceLab, caption: '11 Laboratorium & Robotik' },
  { src: CAMPUS_IMAGES.archeryEquestrian, caption: 'Memanah & Berkuda' },
  { src: CAMPUS_IMAGES.overseasChina, caption: 'Overseas China · 2026' },
];

export const CURRICULUM_PILLARS: CurriculumPillar[] = [
  {
    index: '01',
    id: 'nasional',
    badges: ['SMP & SMA', 'Akreditasi A'],
    title: 'Kurikulum Nasional',
    description:
      'Pembelajaran sistematis dan prediktif yang mengantarkan santri sukses AKM di jenjang SMP serta siap menembus PTN dan PTLN unggulan di jenjang SMA, dipadukan pembinaan lomba, Field Trip, dan Entrepreneur Program.',
    highlights: [
      'Pembinaan intensif Olimpiade & Sukses AKM (SMP)',
      'Program Sukses PTN & PTLN + UTBK (SMA)',
      'Rasio guru terverifikasi 14:1 (SMP) & 16:1 (SMA)',
    ],
    ctaLabel: 'Lihat program jenjang',
    image: CAMPUS_IMAGES.academicClassroom,
    imageAlt: 'Suasana pembelajaran akademik santri Al-Maahira IIBS Malang',
  },
  {
    index: '02',
    id: 'tahfidz',
    badges: ['5–30 Juz', 'Kelas Takhasus'],
    title: 'Asrama & Tahfidz',
    description:
      'Pembinaan Tahsin dan Tahfidz Al-Qur’an berjenjang sesuai kemampuan santri (target 5, 7, 10, 20, hingga 30 Juz) lengkap dengan Kelas Takhasus (15–30 Juz), ujian sertifikasi Kemenag, dan Islamic Character Building.',
    highlights: [
      'Kelas Takhasus: halaqoh lebih intensif, kamar khusus & peluang umroh',
      'Ujian Sertifikasi Tahfidz dengan pengakuan Kementerian Agama',
      'Islamic Camp, Socialpreneur, dan pembinaan akhlak harian',
    ],
    ctaLabel: 'Lihat jadwal asrama',
    image: CAMPUS_IMAGES.tahfidzHall,
    imageAlt: 'Halaqoh Tahfidz Al-Qur’an di lingkungan asrama Al-Maahira',
  },
  {
    index: '03',
    id: 'bahasa',
    badges: ['English & Arabic', 'TOEFL ≥ 450'],
    title: 'Bahasa & Internasional',
    description:
      'Pembiasaan bahasa Inggris dan Arab aktif sejak pagi hari melalui English & Arabic Morning Time, percakapan langsung bersama Native Speaker, Language Month, serta persiapan TOEFL Junior (SMP) dan target TOEFL min. 450 (SMA).',
    highlights: [
      'Bahasa pengantar Inggris & Arab (adaptasi bertahap di semester 1)',
      'Rekor skor TOEFL ITP tertinggi lulusan perdana mencapai 653',
      'Terintegrasi dengan Program Umroh & Overseas Internasional',
    ],
    ctaLabel: 'Lihat program overseas',
    image: CAMPUS_IMAGES.languageLibrary,
    imageAlt: 'Perpustakaan dan pusat pengembangan bahasa Al-Maahira',
  },
  {
    index: '04',
    id: 'diniyah',
    badges: ['Kitab Mu’tabarah', 'Aqidah & Akhlak'],
    title: 'Diniyah & Kitab',
    description:
      'Fondasi keilmuan Islam yang kokoh dan terstruktur mengacu pada kitab-kitab pilihan: Kifayatul Akhyar (Fiqih), Kitabut Tauhid (Aqidah), Khulashah Nurul Yaqin (Siroh), Arba’in Nawawi & Umdatul Ahkam (Hadits), serta Al-‘Arabiyah Baina Yadaik.',
    highlights: [
      'Fiqih, Aqidah, Siroh, Hadits, Akhlak & Bahasa Arab terpadu',
      'Tanpa afiliasi ormas tertentu — berlandaskan Al-Qur’an & As-Sunnah',
      'Pendampingan adab penuntut ilmu (Adabu Thalibil Ilm)',
    ],
    ctaLabel: 'Lihat keseharian santri',
    image: CAMPUS_IMAGES.umrohJourney,
    imageAlt: 'Nuansa pembinaan diniyah dan spiritual Al-Maahira',
  },
  {
    index: '05',
    id: 'lifeskills',
    badges: ['Entrepreneur', 'Life Skills'],
    title: 'Wirausaha & Life Skills',
    description:
      'Membekali santri kemandirian nyata sesuai minat dan bakat melalui program kewirausahaan langsung — mulai dari tata boga, pengelolaan swalayan, handycraft, hingga spa & perawatan kecantikan serta socialpreneur.',
    highlights: [
      'Kelas Memasak, Mengelola Swalayan, Handycraft, Spa & Kecantikan',
      'Kemandirian asrama dengan transaksi nontunai E-Santri',
      'Terhubung dengan Global Entrepreneurship Overseas',
    ],
    ctaLabel: 'Lihat ekstrakurikuler',
    image: CAMPUS_IMAGES.archeryEquestrian,
    imageAlt: 'Kegiatan life skills dan luar ruang santri Al-Maahira',
  },
];

export const DAILY_SCHEDULE: ScheduleRow[] = [
  {
    time: '03.00 – 05.00',
    title: 'Qiyamullail, Subuh & Zikir Pagi',
    subtitle: 'Pembiasaan ibadah & ketenangan hati',
    tag: 'Ibadah',
    detail: 'Berjamaah di Masjid / Hall',
    note: 'Didampingi Musyrif/ah',
  },
  {
    time: '05.00 – 06.00',
    title: 'Halaqoh Tahfidz (Ziyadah)',
    subtitle: 'Setoran hafalan baru pagi hari',
    tag: 'Tahfidz',
    detail: 'Target 5 – 30 Juz',
    note: 'Kelompok sesuai kemampuan',
  },
  {
    time: '06.00 – 07.00',
    title: 'Sarapan Bergizi & Persiapan Kelas',
    subtitle: 'Karbohidrat, protein hewani/nabati, sayur & buah',
    tag: 'Asrama',
    detail: 'Makan 3× sehari teratur',
    note: 'Dining Hall',
  },
  {
    time: '07.00 – 11.30',
    title: 'KBM Akademik Sesi Pagi',
    subtitle: 'Pembelajaran aktif & prediktif berbasis laptop',
    tag: 'Akademik',
    detail: '53 Ruang Kelas AC + LCD',
    note: 'Rasio 28–30 santri/kelas',
  },
  {
    time: '11.30 – 12.30',
    title: 'ISOMA & Makan Siang',
    subtitle: 'Shalat Dzuhur berjamaah & istirahat',
    tag: 'Asrama',
    detail: 'Istirahat siang terjaga',
    note: 'Area Kampus',
  },
  {
    time: '12.30 – 14.30',
    title: 'KBM Akademik Sesi Siang & Ekskul',
    subtitle: 'Penguatan materi, lab, bahasa & minat bakat',
    tag: 'Akademik',
    detail: '11 Lab & Lapangan Outdoor',
    note: 'SMP & SMA',
  },
  {
    time: '16.30 – 18.00',
    title: 'Makan Sore & Maghrib Berjamaah',
    subtitle: 'Transisi sore menuju sesi keasramaan',
    tag: 'Ibadah',
    detail: 'Pembinaan Adab & Akhlak',
    note: 'Asrama Putra / Putri',
  },
  {
    time: '18.00 – 19.00',
    title: 'Tahfidz (Ziyadah & Talaqqi)',
    subtitle: 'Penguatan makhraj, tahsin & murajaah',
    tag: 'Tahfidz',
    detail: 'Talaqqi bersama pengampu',
    note: 'Halaqoh Asrama',
  },
  {
    time: '22.00 WIB',
    title: 'Lampu Kamar Dipadamkan — Wajib Istirahat',
    subtitle: 'Pola tidur sehat untuk kesiapan Qiyamullail',
    tag: 'Asrama',
    detail: 'Pengawasan Musyrif/ah',
    note: 'Kamar Suite 10 Santri',
  },
];

export const EKSKUL_SMP: EkskulRow[] = [
  { category: 'Wajib', name: 'Pramuka & Beladiri', level: 'Seluruh Santri SMP', type: 'Wajib', focus: 'Kepemimpinan & Ketangkasan' },
  { category: 'Olahraga Sunnah', name: 'Berkuda & Memanah', level: 'SMP Putra & Putri', type: 'Pilihan', focus: 'Fokus, Keseimbangan & Stamina' },
  { category: 'Olahraga Tim', name: 'Bola Basket', level: 'SMP Putra & Putri', type: 'Pilihan', focus: 'Sportivitas & Kerja Sama' },
  { category: 'Kreatif & Media', name: 'Desain Grafis, Fotografi & Jurnalistik', level: 'SMP (Dukungan Laptop)', type: 'Pilihan', focus: 'Visual & Literasi Media' },
  { category: 'Bahasa & Dakwah', name: 'English Club, Public Speaking & MTQ', level: 'SMP Putra & Putri', type: 'Pilihan', focus: 'Komunikasi Global & Qur’ani' },
  { category: 'Sains & Life Skill', name: 'Medical Club, Fashion & Gardening', level: 'SMP Putra & Putri', type: 'Pilihan', focus: 'Kesehatan, Estetika & Ramah Lingkungan' },
];

export const EKSKUL_SMA: EkskulRow[] = [
  { category: 'Wajib', name: 'Pramuka & Beladiri', level: 'Seluruh Santri SMA', type: 'Wajib', focus: 'Kepemimpinan & Kedisiplinan' },
  { category: 'Persiapan Kampus', name: 'UTBK IPA (MIA) & UTBK IPS (IIS)', level: 'SMA Kelas 10–12', type: 'Pilihan', focus: 'Target PTN & PTLN Unggulan' },
  { category: 'Riset & Medis', name: 'KIR (Karya Ilmiah Remaja) & Medical Club', level: 'SMA Putra & Putri', type: 'Pilihan', focus: 'Inovasi Ilmiah & Kesehatan' },
  { category: 'Teknologi & Kreatif', name: 'Web Design, Videografi, Desain Grafis & Fotografi', level: 'SMA (Laptop & Kamera)', type: 'Pilihan', focus: 'Portofolio Digital Modern' },
  { category: 'Olahraga Sunnah', name: 'Berkuda, Memanah & Bola Basket', level: 'SMA Putra & Putri', type: 'Pilihan', focus: 'Karakter Tangguh & Prestasi' },
  { category: 'Bisnis & Bahasa', name: 'Entrepreneur, Handycraft, English Club & Public Speaking', level: 'SMA Putra & Putri', type: 'Pilihan', focus: 'Kewirausahaan & Diplomasi' },
];

export const BOARDING_RULES: ScheduleRow[] = [
  {
    time: '1 : 20 — 1 : 40',
    title: 'Rasio Pendampingan Musyrifah',
    subtitle: 'Kelas 7/10 (1:20) · Kelas 8/11 (1:30) · Kelas 9/12 (1:40)',
    tag: 'Pengasuhan',
    detail: 'Pendampingan intensif sesuai usia',
    note: 'Asrama Terpisah',
  },
  {
    time: 'Bebas HP',
    title: 'Komunikasi Terjadwal Setiap Ahad',
    subtitle: 'Santri tidak membawa HP; telepon ke orang tua 1×/minggu (~20 menit) via HP Musyrifah',
    tag: 'Fokus Belajar',
    detail: 'Menjaga fokus & kesehatan mental',
    note: 'Tiap Hari Ahad',
  },
  {
    time: '1× / Bulan',
    title: 'Kunjungan Wali Santri',
    subtitle: 'Akhir pekan pukul 07.00–16.00 WIB di area kampus',
    tag: 'Keluarga',
    detail: 'Silaturahmi & evaluasi berkala',
    note: '07.00 – 16.00 WIB',
  },
  {
    time: 'Cash / E-Santri',
    title: 'Uang Saku & Makan 3× Sehari',
    subtitle: 'Gizi seimbang harian + laundry seragam sudah termasuk SPP bulanan',
    tag: 'Layanan',
    detail: 'Transparan & mudah dipantau',
    note: 'E-Santri System',
  },
  {
    time: 'Perangkat',
    title: 'Ketentuan Laptop Pembelajaran',
    subtitle: 'Minimal Core i3/Ryzen 3 Gen 10, RAM 8 GB, SSD 256 GB (lebih tinggi untuk Desain/Videografi)',
    tag: 'Digital',
    detail: 'Mendukung KBM & proyek riset',
    note: 'Kamera khusus ekskul foto/video',
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'gedung',
    name: 'Gedung Akademik & Lift',
    role: 'Lahan Total 22.515 m² · Akses Lift di Tiap Gedung',
    stat: '4 Gedung Utama',
    description: 'Gedung Akademik + Aula Lt. 4 serta Gedung Asrama 1, 2, dan 3 terpisah Putra & Putri.',
    image: CAMPUS_IMAGES.heroCampus,
  },
  {
    id: 'kelas',
    name: '53 Ruang Kelas Modern',
    role: '32 Kelas SMP & 21 Kelas SMA · AC + LCD Proyektor',
    stat: '28–30 Santri/Kelas',
    description: 'Dilengkapi loker pribadi, meja guru, internet dedicated, serta Kelas Luar Ruangan.',
    image: CAMPUS_IMAGES.academicClassroom,
  },
  {
    id: 'asrama',
    name: 'Kamar Asrama Suite',
    role: 'Luas ~7×20 m · 10 Single Bed · Cleaning Service Pagi',
    stat: '10 Santri/Suite',
    description: '10 meja belajar, 10 rak buku, 10 lemari, AC, 2 ruang ganti & 3 kamar mandi/WC.',
    image: CAMPUS_IMAGES.dormSuite,
  },
  {
    id: 'lab',
    name: '11 Lab, Perpustakaan & AMC',
    role: '4 Lab SMP, 7 Lab SMA, 2 Perpustakaan & Medical Center',
    stat: 'Layanan Medis Asrama',
    description: 'Lab Multimedia/Sains, Al-Maahira Medical Center (AMC), perawatan gigi, dan swalayan.',
    image: CAMPUS_IMAGES.scienceLab,
  },
];

export const PROGRAM_TIERS: ProgramTier[] = [
  {
    id: 'smp',
    name: 'SMP Al-Maahira IIBS',
    metric: '959',
    metricUnit: 'santri aktif · 32 rombel',
    summary: 'Akreditasi A (NPSN 70002481) · Rasio guru 14:1 · Fondasi karakter, tahfidz & sukses AKM.',
    features: [
      'Asrama terpisah Putra (175) & Putri (784)',
      'Kurikulum Nasional, Diniyah Kitab, Bahasa Inggris–Arab & TOEFL Junior',
      '1.380 medali akademik & non-akademik diraih dalam 1 tahun ajaran (2024/2025)',
      'Dapat mendaftar lebih awal via Sistem Indent sejak bangku SD',
    ],
    ctaLabel: 'Tanya PPDB SMP',
    ctaChannel: 'putri',
  },
  {
    id: 'sma',
    badge: '86,16% PTN',
    name: 'SMA Al-Maahira IIBS',
    metric: '667',
    metricUnit: 'santri aktif · 20 rombel',
    summary: 'Akreditasi A (NPSN 70003968) · Rasio guru 16:1 · Akselerasi masuk PTN & kampus luar negeri.',
    features: [
      'Asrama terpisah Putra (94) & Putri (573) di lahan 18.265 m²',
      'Program Sukses PTN/PTLN, UTBK IPA/IPS, target TOEFL min. 450 & Learning Visit',
      '80% santri eligible lolos SNBP 2026 & alumni menembus Monash, Kyoto, UB, ITS, UNAIR, UGM',
      'Sistem Indent / Rolling dibuka sejak kelas 7 SMP (2 gelombang, tes offline/online)',
    ],
    ctaLabel: 'Konsultasi PPDB SMA',
    ctaChannel: 'putra',
    featured: true,
  },
  {
    id: 'takhasus',
    name: "Kelas Takhasus & Ma'had Aly",
    metric: '15–30',
    metricUnit: 'Juz target hafalan',
    summary: 'Jalur percepatan tahfidz intensif di SMP/SMA & program beasiswa pasca-SMA.',
    features: [
      'Kelas Takhasus: durasi halaqoh lebih panjang, kamar khusus & peluang umroh',
      'Ujian sertifikasi tahfidz diakui Kementerian Agama',
      "Ma'had Aly (Putri lulusan SMA): Beasiswa penuh 2 thn kuliah + 4 thn pengabdian",
      'Fokus Tahfidz 30 Juz mutqin, Bahasa Arab aktif & Dirosah Islamiyah',
    ],
    ctaLabel: "Info Takhasus & Ma'had Aly",
    ctaChannel: 'mahadaly',
  },
];

export const OVERSEAS_PROGRAMS: OverseasItem[] = [
  {
    id: 'china-2026',
    dateLabel: 'JANUARI – FEBRUARI 2026',
    title: 'Overseas China: Global Entrepreneurship',
    location: 'Beijing · Shanghai · Suzhou · Yiwu',
    description:
      'Diikuti 60 santri dan 7 ustadz/ustadzah pendamping (paket 8 & 14 hari) untuk belajar langsung etos kerja, ekosistem produksi, dan kewirausahaan global.',
    image: CAMPUS_IMAGES.overseasChina,
  },
  {
    id: 'umroh',
    dateLabel: 'PROGRAM KURIKULUM INTERNASIONAL',
    title: 'Program Umroh & Apresiasi Tahfidz',
    location: 'Makkah & Madinah',
    description:
      'Terintegrasi dalam Kurikulum Bahasa & Internasional. Santri Kelas Takhasus dan peraih prestasi tahfidz terbaik berkesempatan mengikuti program umroh.',
    image: CAMPUS_IMAGES.umrohJourney,
  },
  {
    id: 'learning-visit',
    dateLabel: 'PERSIAPAN STUDI LANJUT SMA',
    title: 'Learning Visit 6 Universitas & Field Trip',
    location: 'Yogyakarta · Bandung · ITS · FK UNDIP',
    description:
      'Kunjungan kampus ~6 hari ke 6 universitas unggulan di Yogyakarta & Bandung serta kunjungan akademik ke ITS Surabaya dan Fakultas Kedokteran UNDIP.',
    image: CAMPUS_IMAGES.universityVisit,
  },
];

export const ACHIEVEMENTS_POLAROIDS: AchievementPolaroid[] = [
  {
    id: 'medali-smp',
    caption: '1.380 Medali SMP dalam 1 Tahun Ajaran',
    year: '2024/2025',
    metric: '1.380 Medali',
    detail: 'Olimpiade Matematika, Seni Rupa Cambridge Factor, Horseback Archery Malaysia & MTQ Nasional.',
    image: CAMPUS_IMAGES.academicClassroom,
    align: 'left',
    rotation: -2.2,
  },
  {
    id: 'awmsc-2026',
    caption: 'Asia World Muslim Student Competition · 57 Negara',
    year: 'Maret 2026',
    metric: 'Global Round Malaysia',
    detail: 'Borong prestasi internasional bersama delegasi pelajar dari 57 negara di Malaysia.',
    image: CAMPUS_IMAGES.tahfidzHall,
    align: 'right',
    rotation: 2.1,
  },
  {
    id: 'tka-2026',
    caption: 'TKA SMP 2026 Melampaui Rerata Jatim & Nasional',
    year: 'Juni 2026',
    metric: 'Matematika 96,67',
    detail: 'Rerata Bahasa Indonesia, Matematika, dan total nilai TKA SMP 2026 melampaui rerata nasional.',
    image: CAMPUS_IMAGES.languageLibrary,
    align: 'left',
    rotation: -1.4,
  },
  {
    id: 'tasmi-upi-2026',
    caption: "Tasmi' Akbar 159 Santri & Juara Umum Sosiologi UPI",
    year: 'Agustus 2026',
    metric: '30 Juz Bil Ghoib',
    detail: '159 santri setoran 5–30 Juz (3 terbaik 30 Juz bil ghoib) & Juara Umum Olimpiade Sosiologi Indonesia di UPI.',
    image: CAMPUS_IMAGES.umrohJourney,
    align: 'right',
    rotation: 1.8,
  },
  {
    id: 'iisro-taekwondo',
    caption: 'Robotik IISRO, Inovasi Malaysia & 4 Emas Taekwondo',
    year: 'November 2026',
    metric: '4 Emas · 2 Perak',
    detail: 'Prestasi Robotik IISRO 2026, inovasi "Tumbuh Tangga" di Malaysia, Taekwondo Super Fight 4 & Golden Ticket IPB.',
    image: CAMPUS_IMAGES.scienceLab,
    align: 'left',
    rotation: -1.8,
  },
  {
    id: 'toefl-653',
    caption: 'Skor TOEFL ITP Tertinggi 653 & 1.196 Medali Angkatan',
    year: 'Rekam Jejak',
    metric: 'TOEFL ITP 653',
    detail: 'Capaian bahasa Inggris internasional sejak angkatan perdana (653, 587, 583) di lingkungan bilingual.',
    image: CAMPUS_IMAGES.archeryEquestrian,
    align: 'right',
    rotation: 1.5,
  },
];

export const ALUMNI_BATCHES: AlumniBatch[] = [
  {
    id: 'angkatan-2',
    batch: 'Angkatan ke-2',
    year: 'Lulusan 2024',
    headline: '83,13% Lulus PTN',
    quote:
      '83,13% lulus PTN (36 santriwati lolos jalur SNBP dan 43 santriwati lolos jalur SNBT) — termasuk lulusan Fakultas Kedokteran UNAIR dengan nilai sempurna 1000 pada Penalaran Matematika UTBK.',
    universities: 'FK UNAIR (Skor UTBK 1000) · PTN Unggulan Nasional',
    highlightStat: '83,13%',
  },
  {
    id: 'angkatan-3',
    batch: 'Angkatan ke-3',
    year: 'Lulusan 2025',
    headline: '86,16% Lulus PTN & PTLN',
    quote:
      'Dari 175 santriwati, 13 diterima di kampus luar negeri (Australia, Jepang, Malaysia), jalur IUP UGM & ITS, Golden Ticket UM, Kedokteran UB & UM, serta Beasiswa Tahfidz 30 Juz.',
    universities: 'Monash Australia · Kyoto Univ. · Tokyo Int’l Univ. · Curtin · UGM · ITS · UB',
    highlightStat: '86,16%',
  },
  {
    id: 'angkatan-4',
    batch: 'Angkatan ke-4',
    year: 'SNBP 2026',
    headline: '80% Eligible Lolos SNBP',
    quote:
      '51 dari 64 santri eligible lolos seleksi SNBP 2026 ke universitas negeri favorit — termasuk 3 santri diterima langsung di jurusan Kedokteran UB dan UIN Malang.',
    universities: 'UB (34) · UNESA (5) · ITS (4) · UNAIR (3) · UPN · UNDIP · UGM · UIN Malang',
    highlightStat: '51 / 64',
  },
];

export const STUDENT_DISTRIBUTION = [
  'Jawa Timur',
  'Kalimantan',
  'Sumatera',
  'Sulawesi',
  'Papua',
  'Johor, Malaysia',
];

export interface RegistrationStep {
  number: string;
  title: string;
  summary: string;
  note: string;
}

export const REGISTRATION_STEPS: RegistrationStep[] = [
  {
    number: '01',
    title: 'Konsultasi & Daftar Online',
    summary:
      'Hubungi Admin PPDB Putra atau Putri untuk memastikan ketersediaan kuota dan jadwal tes terbaru, lalu isi formulir pendaftaran melalui portal resmi PPDB.',
    note: 'Tersedia layanan konsultasi langsung via WhatsApp',
  },
  {
    number: '02',
    title: 'Tes Masuk (Offline / Online)',
    summary:
      'Calon santri mengikuti rangkaian seleksi masuk. Bagi keluarga di luar Malang atau luar pulau, tes tersedia secara online tanpa harus hadir ke kampus.',
    note: 'Fleksibel untuk peserta dari seluruh Indonesia & luar negeri',
  },
  {
    number: '03',
    title: 'Pengumuman Hasil Seleksi',
    summary:
      'Hasil kelulusan disampaikan langsung oleh panitia PPDB disertai informasi teknis tahapan daftar ulang dan rincian administrasi resmi.',
    note: 'Transparan melalui kanal resmi Admin PPDB',
  },
  {
    number: '04',
    title: 'Daftar Ulang & Persiapan Asrama',
    summary:
      'Menyelesaikan daftar ulang untuk mengunci kursi kuota, dilanjutkan panduan perlengkapan asrama, adaptasi bahasa, dan jadwal kedatangan santri baru.',
    note: 'Kursi dikunci setelah daftar ulang dikonfirmasi',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'indent',
    question: 'Kapan waktu terbaik mendaftar? Bagaimana sistem Indent / Rolling bekerja?',
    answer:
      'PPDB Al-Maahira menggunakan sistem Indent / Rolling yang terdiri dari 2 gelombang dan ditutup sewaktu-waktu apabila kuota terpenuhi. Orang tua sudah dapat mendaftarkan ananda sejak kelas 4 SD (untuk jenjang SMP) atau sejak kelas 7 SMP (untuk jenjang SMA).',
  },
  {
    id: 'biaya',
    question: 'Berapa biaya masuk dan SPP bulanan? Apa saja yang sudah termasuk?',
    answer:
      'Rincian biaya resmi disampaikan langsung oleh Admin PPDB Putra maupun Putri agar sesuai tahun ajaran dan gelombang aktif. Sebagai gambaran layanan, laundry seragam sudah termasuk dalam SPP, sedangkan biaya kegiatan outing, wisuda, dan program overseas dibayarkan terpisah.',
  },
  {
    id: 'tes-online',
    question: 'Kami berdomisili di luar Malang / luar Jawa — apakah tes masuk bisa online?',
    answer:
      'Bisa. Seleksi masuk Al-Maahira tersedia dalam pilihan offline di kampus maupun online dari rumah. Santri Al-Maahira saat ini berasal dari berbagai daerah mulai Jawa Timur, Kalimantan, Sumatera, Sulawesi, Papua, hingga Johor, Malaysia.',
  },
  {
    id: 'hp-komunikasi',
    question: 'Apakah santri boleh membawa HP? Bagaimana orang tua berkomunikasi dengan anak?',
    answer:
      'Santri tidak diperkenankan membawa HP pribadi agar fokus pada ibadah, belajar, dan pergaulan sehat. Komunikasi dengan orang tua terjadwal 1 kali sepekan setiap hari Ahad (sekitar 20 menit) menggunakan HP resmi musyrifah/pengasuh.',
  },
  {
    id: 'kunjungan',
    question: 'Seberapa sering orang tua boleh menjenguk, dan kapan santri boleh izin pulang?',
    answer:
      'Orang tua dapat berkunjung 1 kali setiap bulan pada akhir pekan pukul 07.00–16.00 WIB. Adapun izin pulang di luar jadwal libur hanya diberikan untuk keperluan keluarga inti, yaitu sakit parah, meninggal dunia, pernikahan keluarga inti, atau ibadah umroh/haji.',
  },
  {
    id: 'bahasa',
    question: 'Anak saya belum lancar bahasa Inggris atau Arab, apakah akan kesulitan?',
    answer:
      'Tidak perlu khawatir. Meski bahasa pengantar harian menggunakan bahasa Inggris dan Arab, pada semester pertama Bahasa Indonesia tetap digunakan secara berdampingan sehingga santri baru dapat beradaptasi dengan nyaman dan bertahap.',
  },
  {
    id: 'makan-kesehatan',
    question: 'Bagaimana pola makan dan penanganan kesehatan santri di asrama?',
    answer:
      'Santri mendapatkan layanan makan teratur 3 kali sehari. Untuk kesehatan, kampus dilengkapi Al-Maahira Medical Center (AMC) beserta layanan perawatan gigi sehingga kondisi kesehatan santri terpantau dengan baik.',
  },
  {
    id: 'uang-saku',
    question: 'Bagaimana pengelolaan uang saku santri agar aman dan terkontrol?',
    answer:
      'Pengelolaan uang saku santri dapat dilakukan secara tunai maupun non-tunai melalui sistem E-Santri, sehingga transaksi harian di lingkungan kampus lebih tertib dan mudah dipantau.',
  },
  {
    id: 'laptop',
    question: 'Apakah santri membutuhkan laptop? Apa spesifikasi minimalnya?',
    answer:
      'Ya, untuk menunjang kegiatan belajar digital. Spesifikasi minimal yang dianjurkan adalah prosesor Intel Core i3 atau AMD Ryzen 3 Generasi 10 ke atas, RAM 8 GB, dan penyimpanan SSD 256 GB.',
  },
  {
    id: 'afiliasi',
    question: 'Apakah Al-Maahira berafiliasi dengan ormas keagamaan tertentu?',
    answer:
      'Tidak. Al-Maahira IIBS Malang berdiri di bawah Yayasan Pendidikan Tazkiyatun Nafsi Malang, tidak berafiliasi dengan ormas tertentu, dan menyelenggarakan pendidikan berlandaskan Al-Qur’an dan As-Sunnah dengan pendekatan Friendly Education.',
  },
];

export const ALUMNI_UNIVERSITIES = [
  'Monash University',
  'Kyoto University',
  'Tokyo Int’l University',
  'Curtin University',
  'Universitas Gadjah Mada',
  'ITS Surabaya',
  'Universitas Brawijaya',
  'Universitas Airlangga',
  'Universitas Diponegoro',
  'UNESA',
  'UIN Malang',
];

/* ============================================================
 * Data tambahan landing v2 — sumber: Rekap Knowledge Base Front Office (11 Des 2026)
 * & Rapat Marketing 10 Des 2026. Data [KONFLIK]/[TIDAK DITEMUKAN] sengaja tidak ditampilkan.
 * ============================================================ */

export const PROFILE_FACTS = [
  { label: 'Berdiri', value: '2019', note: 'Angkatan perdana lulus 10 Juni 2023' },
  { label: 'Yayasan', value: 'Tazkiyatun Nafsi', note: 'Yayasan Pendidikan Malang, sejak 2006' },
  { label: 'Jenjang', value: 'SMP & SMA', note: 'NPSN 70002481 · 70003968' },
  { label: 'Akreditasi', value: 'A', note: 'SMP & SMA (BAN-S/M)' },
];

export const PROFILE_UNITS = [
  "Ma'had Aly Al-Maahira (Pengkaderan Musyrifah)",
  'Al-Maahira Language Center',
  'Travel Al-Maahira',
];

export const PROFILE_VISION =
  'Terwujudnya prestasi yang unggul, budaya ramah lingkungan, fokus pada Islamic Value, Excellent Academic, and Friendly Based Education berdasarkan Al-Qur’an dan As-Sunnah.';

export const PROFILE_MISSION = [
  'Menanamkan aqidah, akhlak, dan muamalah berdasarkan Al-Qur’an & As-Sunnah',
  'Menyiapkan generasi penghafal Al-Qur’an',
  'Meningkatkan kompetensi guru untuk prestasi nasional & internasional',
  'Membangun budaya ramah lingkungan',
  'Membekali life skill sesuai minat & bakat santri',
];

export interface CalendarItem {
  id: string;
  label: string;
  title: string;
  description: string;
}

/** Mekanisme PPDB publik. Tanggal pasti gelombang belum ditetapkan → tidak ditulis. */
export const PPDB_CALENDAR: CalendarItem[] = [
  {
    id: 'indent-smp',
    label: 'Mulai kelas 4 SD',
    title: 'Indent jenjang SMP',
    description: 'Orang tua dapat mengamankan kursi SMP sejak ananda duduk di kelas 4 SD melalui sistem Indent / Rolling.',
  },
  {
    id: 'indent-sma',
    label: 'Mulai kelas 7 SMP',
    title: 'Indent jenjang SMA',
    description: 'Pendaftaran SMA dibuka sejak kelas 7 SMP — untuk santri internal maupun dari sekolah lain.',
  },
  {
    id: 'gelombang',
    label: '2 Gelombang',
    title: 'Ditutup saat kuota penuh',
    description: 'Setiap tahun ajaran terdiri dari 2 gelombang pendaftaran dan dapat ditutup sewaktu-waktu jika kuota terpenuhi.',
  },
  {
    id: 'tes',
    label: 'Offline / Online',
    title: 'Tes masuk fleksibel',
    description: 'Tes seleksi dapat diikuti di kampus atau secara online. Open Campus & tes on-spot juga digelar di beberapa kota.',
  },
];

/**
 * Jadwal live streaming PPDB (Rapat 10 Des 2026). Tanggal mulai belum ditetapkan,
 * jadi `tampil` = false. Ubah ke true setelah tim media memastikan jadwal berjalan.
 */
export const LIVE_STREAMING = {
  tampil: false,
  slots: [
    { hari: 'Selasa & Kamis', jam: '16.00 – 17.30 WIB' },
    { hari: 'Sabtu & Ahad', jam: '09.00 – 10.30 WIB' },
  ],
  catatan: 'Dipandu 2 host (Akademik & PPDB) — tanya langsung seputar kurikulum, asrama, dan pendaftaran.',
};

export const STUDENT_COMPOSITION = [
  { unit: 'SMP', putra: 175, putri: 784, total: 959, rombel: 32 },
  { unit: 'SMA', putra: 94, putri: 573, total: 667, rombel: 20 },
];

export const FEE_INCLUDED = [
  'Makan 3× sehari dengan menu gizi seimbang',
  'Laundry seragam (termasuk dalam SPP bulanan)',
  'Layanan kesehatan Al-Maahira Medical Center',
  'Kamar suite ber-AC, 10 santri per kamar',
];

export const FEE_EXTRA = [
  'Wisuda',
  'Rekreasi / outbond & studi banding',
  'Program overseas & umroh',
  'Laundry pakaian non-seragam',
];

export interface ParentConcern {
  id: string;
  tag: string;
  concern: string;
  solution: string;
  proof: string;
}

export const PARENT_CONCERNS: ParentConcern[] = [
  {
    id: 'gadget',
    tag: 'Fokus & Pergaulan',
    concern: 'Khawatir anak kecanduan gadget & terpapar pergaulan kurang sehat?',
    solution:
      'Santri tidak membawa HP pribadi. Aktivitas terstruktur 03.00–22.00 di lingkungan asrama terpisah Putra & Putri dengan pendampingan pengasuh.',
    proof: 'Komunikasi terjadwal 1×/pekan tiap Ahad via HP musyrifah',
  },
  {
    id: 'seimbang',
    tag: 'Agama & Akademik',
    concern: 'Ingin anak hafal Al-Qur’an tanpa tertinggal peluang kampus terbaik?',
    solution:
      'Empat pilar kurikulum berjalan seimbang: Akademik Nasional, Diniyah, Tahfidz bersanad, dan Bahasa Inggris & Arab.',
    proof: '86,16% alumni Angkatan 3 lolos PTN & PTLN · 80% eligible lolos SNBP 2026',
  },
  {
    id: 'adaptasi',
    tag: 'Kenyamanan Asrama',
    concern: 'Takut anak kangen rumah, sakit, atau kaget dengan bahasa asing?',
    solution:
      'Pendekatan Friendly Education: semester 1 masih didampingi Bahasa Indonesia, makan teratur 3×/hari, fasilitas medis AMC + perawatan gigi, dan kunjungan bulanan.',
    proof: 'Kunjungan orang tua 1×/bulan · laundry seragam termasuk SPP',
  },
  {
    id: 'akses',
    tag: 'Luar Kota & Seleksi',
    concern: 'Berdomisili di luar Malang atau luar Jawa — apakah prosesnya rumit?',
    solution:
      'Tes masuk tersedia secara online maupun offline di kampus. Lokasi kampus strategis di Karangploso (~8 menit dari Exit Tol Singosari/Karanglo).',
    proof: 'Santri berasal dari Jawa Timur hingga Papua & Johor, Malaysia',
  },
];
