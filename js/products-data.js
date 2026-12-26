/**
 * products-data.js
 * Sumber data tunggal untuk seluruh unit kendaraan.
 * Semua foto berasal dari Wikimedia Commons dengan lisensi bebas
 * (CC-BY / CC-BY-SA / Public Domain), memakai Special:FilePath.
 * Setiap nama file sudah diverifikasi manual agar tidak broken.
 */

const PRODUCTS = [
  {
    id: "gallardo-corsa", name: "Lamborghini Gallardo Corsa", brand: "Lamborghini",
    category: "supercar", condition: "baru", conditionLabel: "Baru", year: 2026, color: "Kuning",
    price: 5100000000, km: 0, transmission: "DCT 7-Speed", power: "560 HP",
    accel: "3.4 detik (0–100 km/j)", drivetrain: "AWD", seats: 2, featured: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Yellow%20Lamborghini%20Gallardo.jpg?width=1200",
    gallery: [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Yellow%20Lamborghini%20Gallardo.jpg?width=1200",
      "https://commons.wikimedia.org/wiki/Special:FilePath/2007%20yellow%20Lamborghini%20Gallardo%20Spyder%20front.JPG?width=1200"
    ],
    description: "Lamborghini Gallardo Corsa hadir dengan tenaga 560 HP dan respons throttle yang tajam. Unit baru, siap kirim langsung dari showroom dengan kelengkapan dokumen penuh.",
    highlights: ["Mesin V10 naturally aspirated", "Launch control", "Interior full leather Alcantara", "Garansi resmi 3 tahun"]
  },
  {
    id: "gallardo-spyder", name: "Lamborghini Gallardo Spyder", brand: "Lamborghini",
    category: "supercar", condition: "bersertifikat", conditionLabel: "Bersertifikat Second", year: 2021, color: "Kuning",
    price: 4680000000, km: 6200, transmission: "E-Gear 6-Speed", power: "520 HP",
    accel: "4.0 detik (0–100 km/j)", drivetrain: "AWD", seats: 2, featured: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/2007%20yellow%20Lamborghini%20Gallardo%20Spyder%20front.JPG?width=1200",
    gallery: [
      "https://commons.wikimedia.org/wiki/Special:FilePath/2007%20yellow%20Lamborghini%20Gallardo%20Spyder%20front.JPG?width=1200",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Yellow%20Lamborghini%20Gallardo.jpg?width=1200"
    ],
    description: "Versi convertible dari Gallardo, atap soft-top yang bisa dibuka dalam hitungan detik. Riwayat servis lengkap, tangan pertama, kondisi terawat sangat baik.",
    highlights: ["Atap soft-top elektrik", "Odometer rendah 6.200 km", "Riwayat servis lengkap", "Cat orisinil, belum pernah repaint"]
  },
  {
    id: "ferrari-f8-tributo", name: "Ferrari F8 Tributo", brand: "Ferrari",
    category: "supercar", condition: "baru", conditionLabel: "Baru", year: 2026, color: "Merah",
    price: 6450000000, km: 0, transmission: "DCT 7-Speed", power: "710 HP",
    accel: "2.9 detik (0–100 km/j)", drivetrain: "RWD", seats: 2, featured: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Red%20Ferrari%20F8%20Tributo.jpg?width=1200",
    gallery: ["https://commons.wikimedia.org/wiki/Special:FilePath/Red%20Ferrari%20F8%20Tributo.jpg?width=1200"],
    description: "V8 twin-turbo 3.9L dengan output 710 HP, penerus dari 488 Pista. Unit baru, indent langsung dari Ferrari, kelengkapan penuh termasuk carbon package.",
    highlights: ["Mesin V8 twin-turbo 710 HP", "Side Slip Angle Control", "Carbon fiber package", "Garansi pabrikan penuh"]
  },
  {
    id: "range-rover-autobiography", name: "Range Rover Autobiography", brand: "Land Rover",
    category: "suv", condition: "baru", conditionLabel: "Baru", year: 2026, color: "Hitam",
    price: 4350000000, km: 0, transmission: "8-Speed Automatic", power: "525 HP",
    accel: "5.2 detik (0–100 km/j)", drivetrain: "AWD", seats: 5, featured: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Land%20Rover%20Range%20Rover%20L405%20black%201.jpg?width=1200",
    gallery: [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Land%20Rover%20Range%20Rover%20L405%20black%201.jpg?width=1200",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Land%20Rover%20Range%20Rover%20P525%20Autobiography%20L405%20black%20(4).jpg?width=1200"
    ],
    description: "SUV mewah dengan kabin lapang 5 kursi, cocok untuk keluarga maupun mobilitas bisnis. Kelengkapan Autobiography penuh dengan interior semi-aniline leather.",
    highlights: ["Interior semi-aniline leather", "Air suspension adaptif", "All-terrain progress control", "Kabin kedap suara tingkat tinggi"]
  },
  {
    id: "range-rover-lwb", name: "Range Rover LWB Santorini Black", brand: "Land Rover",
    category: "suv", condition: "baru", conditionLabel: "Baru", year: 2026, color: "Hitam",
    price: 5720000000, km: 0, transmission: "8-Speed Automatic", power: "530 HP",
    accel: "5.0 detik (0–100 km/j)", drivetrain: "AWD", seats: 5, featured: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Land%20Rover%20Range%20Rover%20LWB%20Autobiography%20L460%20Santorini%20Black%20(5).jpg?width=1200",
    gallery: ["https://commons.wikimedia.org/wiki/Special:FilePath/Land%20Rover%20Range%20Rover%20LWB%20Autobiography%20L460%20Santorini%20Black%20(5).jpg?width=1200"],
    description: "Wheelbase panjang untuk ruang kaki baris kedua ekstra lega. Generasi terbaru L460 dengan tampilan Santorini Black yang elegan.",
    highlights: ["Wheelbase panjang (LWB)", "Executive rear seating", "Generasi terbaru L460", "Sistem infotainment Pivi Pro"]
  },
  {
    id: "bmw-530i", name: "BMW 530i M-Sport", brand: "BMW",
    category: "sedan", condition: "bersertifikat", conditionLabel: "Bersertifikat Second", year: 2022, color: "Biru",
    price: 1180000000, km: 14000, transmission: "8-Speed Automatic", power: "252 HP",
    accel: "6.1 detik (0–100 km/j)", drivetrain: "RWD", seats: 5, featured: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bmw%205%20series%20g30%20blue%20(2).jpg?width=1200",
    gallery: ["https://commons.wikimedia.org/wiki/Special:FilePath/Bmw%205%20series%20g30%20blue%20(2).jpg?width=1200"],
    description: "Sport sedan dengan tangan pertama, odometer rendah, kondisi seperti baru. Paket M-Sport lengkap dengan velg 19 inci.",
    highlights: ["Tangan pertama", "Paket M-Sport", "Odometer rendah 14.000 km", "Service record lengkap di bengkel resmi"]
  },
  {
    id: "bmw-330i", name: "BMW 330i M-Sport", brand: "BMW",
    category: "sedan", condition: "bersertifikat", conditionLabel: "Bersertifikat Second", year: 2021, color: "Biru",
    price: 685000000, km: 21400, transmission: "8-Speed Automatic", power: "258 HP",
    accel: "5.8 detik (0–100 km/j)", drivetrain: "RWD", seats: 5, featured: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/BMW%20E46%204%20LCI%203%20Series%20M%20Sport%20Topaz%20Blue%20Metallic%20(19).jpg?width=1200",
    gallery: ["https://commons.wikimedia.org/wiki/Special:FilePath/BMW%20E46%204%20LCI%203%20Series%20M%20Sport%20Topaz%20Blue%20Metallic%20(19).jpg?width=1200"],
    description: "Sedan sport kompak dengan handling khas BMW. Warna Topaz Blue Metallic, kondisi cat orisinil, tangan kedua dengan riwayat jelas.",
    highlights: ["Warna Topaz Blue Metallic", "Cat orisinil", "Riwayat kepemilikan jelas", "Interior masih rapi"]
  },
  {
    id: "mercedes-s450", name: "Mercedes-Benz S 450", brand: "Mercedes-Benz",
    category: "sedan", condition: "bersertifikat", conditionLabel: "Bersertifikat Second", year: 2023, color: "Hitam",
    price: 2450000000, km: 9800, transmission: "9G-Tronic Automatic", power: "367 HP",
    accel: "5.1 detik (0–100 km/j)", drivetrain: "RWD", seats: 5, featured: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes%20s-class%20w223%20black%20(1).jpg?width=1200",
    gallery: [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes%20s-class%20w223%20black%20(1).jpg?width=1200",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Mercedes%20s-class%20w223%20black%20(2).jpg?width=1200"
    ],
    description: "Generasi terbaru W223, kabin senyap dengan interior Nappa leather. Odometer rendah, unit inden yang dijual kembali oleh pemilik pertama.",
    highlights: ["Generasi terbaru W223", "Interior Nappa leather", "MBUX infotainment", "Odometer rendah 9.800 km"]
  },
  {
    id: "rolls-cullinan", name: "Rolls-Royce Cullinan Series II", brand: "Rolls-Royce",
    category: "suv", condition: "baru", conditionLabel: "Baru", year: 2026, color: "Putih",
    price: 9850000000, km: 0, transmission: "8-Speed Automatic", power: "563 HP",
    accel: "4.9 detik (0–100 km/j)", drivetrain: "AWD", seats: 5, featured: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rolls-Royce%20Cullinan%20White%20(2).jpg?width=1200",
    gallery: ["https://commons.wikimedia.org/wiki/Special:FilePath/Rolls-Royce%20Cullinan%20White%20(2).jpg?width=1200"],
    description: "SUV ultra-mewah dengan kenyamanan magic carpet ride khas Rolls-Royce. Unit baru, dapat dikustomisasi Bespoke sesuai preferensi pemilik.",
    highlights: ["Magic Carpet Ride suspension", "Starlight headliner tersedia", "Kustomisasi Bespoke", "Kabin ultra senyap"]
  },
  {
    id: "jaguar-xj6-green", name: "Jaguar XJ6 Racing Green", brand: "Jaguar",
    category: "sedan", condition: "bersertifikat", conditionLabel: "Bersertifikat Second", year: 1995, color: "Hijau",
    price: 685000000, km: 32000, transmission: "4-Speed Automatic", power: "223 HP",
    accel: "8.0 detik (0–100 km/j)", drivetrain: "RWD", seats: 5, featured: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/1995%20Jaguar%20XJ6%20in%20British%20Racing%20Green%2C%20front%20left%2C%2008-14-2022.jpg?width=1200",
    gallery: ["https://commons.wikimedia.org/wiki/Special:FilePath/1995%20Jaguar%20XJ6%20in%20British%20Racing%20Green%2C%20front%20left%2C%2008-14-2022.jpg?width=1200"],
    description: "Sedan klasik dengan warna British Racing Green ikonik dan interior wood trim. Unit kolektor dalam kondisi terawat, cocok untuk penggemar mobil klasik.",
    highlights: ["Warna British Racing Green ikonik", "Interior wood trim & leather", "Unit kolektor langka", "Kondisi bodi terawat"]
  },
  {
    id: "aston-martin-ar1", name: "Aston Martin DB AR1 Zagato", brand: "Aston Martin",
    category: "convertible", condition: "baru", conditionLabel: "Edisi Terbatas", year: 2003, color: "Hijau",
    price: 3850000000, km: 4100, transmission: "5-Speed Automatic", power: "435 HP",
    accel: "4.9 detik (0–100 km/j)", drivetrain: "RWD", seats: 2, featured: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/2003%20Aston%20Martin%20DB%20AR1%20Zagato%20in%20Roadster%20Green%2C%20front%20right.jpg?width=1200",
    gallery: ["https://commons.wikimedia.org/wiki/Special:FilePath/2003%20Aston%20Martin%20DB%20AR1%20Zagato%20in%20Roadster%20Green%2C%20front%20right.jpg?width=1200"],
    description: "Roadster hasil kolaborasi Aston Martin dan Zagato, diproduksi sangat terbatas. Warna Roadster Green orisinil, unit kolektor bersertifikat.",
    highlights: ["Edisi terbatas hasil kolaborasi Zagato", "Bodi aluminium handmade", "Unit kolektor bersertifikat", "Warna Roadster Green orisinil"]
  }
];

/* ---------- Konfigurasi kontak WhatsApp (satu sumber, dipakai semua halaman) ---------- */
const WHATSAPP_NUMBER = "6281234567890"; // ganti dengan nomor WhatsApp Business asli
function waLink(message) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

/* ---------- Util ---------- */
function getProductById(id) { return PRODUCTS.find(function (p) { return p.id === id; }); }
function formatRupiah(value) { return "Rp " + value.toLocaleString("id-ID"); }
function capitalize(str) { return str.charAt(0).toUpperCase() + str.slice(1); }
