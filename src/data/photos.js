// Foto-foto yang dikategorikan berdasarkan inspeksi visual langsung dari file di public/
// A. Solo Photos — khusus untuk Homepage (hanya menampilkan Reta sendiri)
// B. Together Photos — khusus untuk halaman Memories (menampilkan Reta bersama sahabat)

export const soloPhotos = [
  {
    id: 'solo-1',
    src: '/WhatsApp Image 2026-12-26 at 10.52.14.jpeg',
    alt: 'Reta memegang kue ulang tahun dengan lilin menyala',
    caption: 'Today is all about you, Reta ♡',
    subcaption: 'Make a wish under the warm candlelight ✨',
    date: 'Birthday Moment',
    isHero: true,
  },
];

export const togetherPhotos = [
  {
    id: 'together-1',
    src: '/WhatsApp Image 2026-12-26 at 10.39.33.jpeg',
    alt: 'Reta dan sahabat berfoto di bawah bunga bugenvil merah muda dan putih',
    caption: 'Underneath blooming pink bougainvillea 🌸',
    note: 'Langkah kecil, tawa besar, dan bunga-bunga cantik di sekitar kita.',
    size: 'tall',
    tilt: -2.2,
    tag: 'Blooming Days',
  },
  {
    id: 'together-2',
    src: '/WhatsApp Image 2026-12-26 at 10.39.31.jpeg',
    alt: 'Reta dan sahabat tersenyum manis di kafe bernuansa hangat',
    caption: 'Warm lights & endless stories ✨',
    note: 'Obrolan malam yang selalu terasa terlalu singkat kalau sama kamu.',
    size: 'medium',
    tilt: 1.8,
    tag: 'Cozy Night',
  },
  {
    id: 'together-3',
    src: '/WhatsApp Image 2026-12-26 at 10.39.32.jpeg',
    alt: 'Reta dan sahabat berpose manis menopang dagu bersama',
    caption: 'Soft smiles & favorite company ♡',
    note: 'Selalu ada alasan untuk tersenyum tiap kali ketemu.',
    size: 'medium',
    tilt: -1.5,
    tag: 'Sweet Moment',
  },
  {
    id: 'together-4',
    src: '/WhatsApp Image 2026-12-26 at 10.39.32 (2).jpeg',
    alt: 'Reta dan sahabat berpose playful di kafe',
    caption: 'Playful little moments 🎀',
    note: 'Sisi ceria yang bikin suasana selalu hidup dan penuh tawa.',
    size: 'small',
    tilt: 2.5,
    tag: 'Silly & Cute',
  },
  {
    id: 'together-5',
    src: '/WhatsApp Image 2026-12-26 at 10.39.33 (1).jpeg',
    alt: 'Reta dan sahabat tersenyum cerah sambil berpose',
    caption: 'Brighter together, always 🌟',
    note: 'Terima kasih sudah selalu jadi sahabat yang hangat.',
    size: 'medium',
    tilt: -2.0,
    tag: 'Besties',
  },
  {
    id: 'together-6',
    src: '/WhatsApp Image 2026-12-26 at 10.39.33 (2).jpeg',
    alt: 'Reta dan sahabat berfoto landscape dengan senyum lebar di kafe',
    caption: 'Happiness captured in one frame 💕',
    note: 'Satu frame yang merangkum betapa berharganya kebersamaan ini.',
    size: 'wide',
    tilt: 1.4,
    tag: 'Golden Hour',
  },
  {
    id: 'together-7',
    src: '/WhatsApp Image 2026-12-26 at 10.39.32 (1).jpeg',
    alt: 'Reta dan sahabat berpose akrab di kafe',
    caption: 'Every angle, pure joy 🌷',
    note: 'Momen spontan yang selalu layak disimpan selamanya.',
    size: 'small',
    tilt: -1.8,
    tag: 'Candid',
  },
];

// Tidak ada foto yang ambigu; semua 8 foto di public/ terverifikasi jelas.
export const needsReviewPhotos = [];
