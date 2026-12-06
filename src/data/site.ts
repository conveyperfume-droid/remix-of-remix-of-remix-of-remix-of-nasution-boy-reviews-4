import kuliner from "@/assets/illustration-kuliner.webp.asset.json";
import penginapan from "@/assets/illustration-penginapan.webp.asset.json";
import umkm from "@/assets/illustration-umkm.webp.asset.json";
import wisata from "@/assets/illustration-wisata.webp.asset.json";

export const profile = {
  name: "Nasution Boy",
  tagline: "Review kuliner, wisata, penginapan & UMKM se-Jawa Barat",
  bio: "Jalan, cobain, terus ceritain apa adanya. Dari warung pinggir jalan sampai villa di pegunungan, semua saya review biar kamu nggak salah pilih.",
};

export const socials = {
  instagram: { handle: "@nasutionboy", url: "https://www.instagram.com/nasutionboy" },
  tiktok: { handle: "@nasution.boy", url: "https://www.tiktok.com/@nasution.boy" },
  instagramDm: "https://ig.me/m/nasutionboy",
};

export const categories = [
  {
    title: "Kuliner & Kafe",
    image: kuliner.url,
    description: "Makanan khas Sunda, jajanan kaki lima, sampai kafe yang lagi viral.",
  },
  {
    title: "Tempat Wisata",
    image: wisata.url,
    description: "Curug, kebun teh, pantai selatan, dan spot liburan akhir pekan.",
  },
  {
    title: "Hotel & Penginapan",
    image: penginapan.url,
    description: "Hotel, villa, dan glamping: kamar, fasilitas, dan harga jujur.",
  },
  {
    title: "Produk & UMKM",
    image: umkm.url,
    description: "Produk lokal dan usaha kecil Jawa Barat yang layak dikenal lebih luas.",
  },
];

export const areas = [
  "Bandung",
  "Bogor",
  "Depok",
  "Bekasi",
  "Garut",
  "Sumedang",
  "Cianjur",
  "Sukabumi",
  "Tasikmalaya",
  "Cirebon",
  "Pangandaran",
  "Purwakarta",
];

export const collabServices = [
  { title: "Video review TikTok", description: "Video pendek yang jujur dan menarik untuk bisnis kamu." },
  { title: "Reels Instagram", description: "Konten Reels dengan cerita, rasa, dan suasana tempatnya." },
  { title: "Instagram Story", description: "Liputan langsung saat kunjungan, lengkap dengan tautan." },
  { title: "Kunjungan langsung", description: "Datang ke lokasi kamu di seluruh Jawa Barat." },
];

export const collabAdvantages = [
  { title: "Storyline siap pakai", description: "Sebelum syuting, brand dapat PDF arahan shooting per scene: hook, dialog, teks layar, sampai caption." },
  { title: "Konsep bisa request", description: "Punya ide atau brief sendiri? Konsep, hook, dan gaya video bisa disesuaikan dengan kebutuhan brand." },
  { title: "Video yang bercerita", description: "Bukan sekadar review. Penonton diajak ikut masuk ke alur usaha kamu, dari awal datang sampai merasakan produknya langsung." },
  { title: "Revisi sebelum tayang", description: "Draft video dikirim dulu untuk dicek brand. Tayang setelah disetujui." },
  { title: "Sesuai brief brand", description: "Adegan wajib, produk, dan pesan utama dari brief dicek satu per satu sebelum dikirim." },
  { title: "Datang ke lokasi", description: "Liputan langsung ke store, kafe, atau tempat wisata di seluruh Jawa Barat." },
];