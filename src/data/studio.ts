// Studio facts below are placeholders until the owner confirms them:
// phone number, address, opening hours, and prices all still need real values.

import type { OpeningHours } from "@/lib/booking";

export const studio = {
  name: "GGS Beauty Hairstudio",
  shortName: "GGS",
  tagline: "Potong, warna, dan perawatan rambut di Bandung",
  intro:
    "Satu studio untuk rambut: potong, warnai, rawat. Konsultasi dulu, baru kerjain — jadi hasilnya pas sama bentuk wajah dan gaya kamu.",
  address: "Jl. R.E. Martadinata No. 24, Bandung",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Jl.+R.E.+Martadinata+No.+24+Bandung",
  // Digits only, international format. Placeholder — replace with the studio's real number.
  whatsapp: "6281234567890",
  instagram: { handle: "@ggsbeautyhairstudio", url: "https://www.instagram.com/ggsbeautyhairstudio" },
};

/** Indexed by Date.getDay(): 0 = Sunday ... 6 = Saturday. Monday closed. */
export const openingHours: OpeningHours = [
  { open: "10:00", close: "20:00" }, // Sunday
  null, // Monday
  { open: "10:00", close: "20:00" }, // Tuesday
  { open: "10:00", close: "20:00" }, // Wednesday
  { open: "10:00", close: "20:00" }, // Thursday
  { open: "10:00", close: "20:00" }, // Friday
  { open: "10:00", close: "20:00" }, // Saturday
];

export const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export type Service = {
  name: string;
  description: string;
  price: number;
  duration: string;
};

export const services: Service[] = [
  {
    name: "Potong rambut + cuci & blow dry",
    description: "Konsultasi model dulu, lalu potong, keramas, dan atur gaya sampai rapi.",
    price: 85000,
    duration: "60 menit",
  },
  {
    name: "Potong rambut pria",
    description: "Pompadour, undercut, atau crop — finish dengan styling.",
    price: 55000,
    duration: "45 menit",
  },
  {
    name: "Catok & smoothing",
    description: "Rambut lurus rapi sampai 3 bulan, dengan perawatan sebelum dan sesudah.",
    price: 175000,
    duration: "90 menit",
  },
  {
    name: "Colouring full",
    description: "Satu warna rata dari akar sampai ujung, pilih dari 40+ palet.",
    price: 350000,
    duration: "120 menit",
  },
  {
    name: "Balayage & highlights",
    description: "Gradasi natural yang tetap rapi walau rambut mulai tumbuh.",
    price: 450000,
    duration: "150 menit",
  },
  {
    name: "Keratin treatment",
    description: "Kurangi frizz dan bikin rambut gampang diatur sampai 4 bulan.",
    price: 400000,
    duration: "120 menit",
  },
  {
    name: "Hair spa & creambath",
    description: "Pijat kepala, masker rambut, dan uap hangat untuk rambut kering.",
    price: 120000,
    duration: "60 menit",
  },
  {
    name: "Rias pengantin & event",
    description: "Hairdo dan riasan untuk akad, resepsi, wisuda, atau photoshoot.",
    price: 500000,
    duration: "90 menit",
  },
];

export const studioAdvantages = [
  {
    title: "Konsultasi sebelum kerjain",
    description: "Kita cek kondisi rambut dan bentuk wajah dulu, baru putusin modelnya.",
  },
  {
    title: "Harga jelas di awal",
    description: "Semua layanan ada di daftar ini. Tidak ada biaya tambahan setelah selesai.",
  },
  {
    title: "Produk yang aman",
    description: "Pewarna dan perawatan dari merek yang sudah teruji, tidak bikin rambut kering.",
  },
  {
    title: "Booking lewat WhatsApp",
    description: "Kirim layanan, tanggal, dan jam yang kamu mau. Kami balas dan konfirmasi.",
  },
];
