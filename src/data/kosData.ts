// Data master Kos Connect
// Mendukung multi-kos (Kos ABS & Kos Campur Mitra #2)

export interface PhotoDetail {
  url: string;
  title: string;
  desc: string;
  thumbLabel?: string;
}

export interface RoomType {
  id: string;
  name: string;
  shortName?: string;
  tagline: string;
  badge?: string;
  priceMonthly: number;
  priceQuarterly?: number;
  priceSemester?: number;
  priceYearly?: number;
  deposit: number;
  bookingFeePercent?: number;
  availableRooms?: number;
  availabilityLabel?: string;
  size: string;
  bathroomSize?: string;
  bedType: string;
  ac: boolean;
  bathroomInside: boolean;
  images: string[];
  photoDetails?: PhotoDetail[];
  videoUrl?: string;
  videoLabel?: string;
  keyFeatures: string[];
  roomFacilities: string[];
}

export interface FacilityGroup {
  category: string;
  icon: string;
  items: { name: string; desc: string; icon: string }[];
}

export interface KosItem {
  id: string;
  name: string;
  slug: string;
  verified: boolean;
  kosCategory: string;
  partnerStatus: string;
  badgeText: string;
  pricePeriodLabel?: string;
  priceDisclaimer?: string;
  hasDurationDiscounts: boolean;
  depositRefundNote?: string;
  bookingFeePolicy?: string;
  tagline: string;
  description: string;
  address: string;
  area: string;
  mapsUrl: string;
  distanceToCampus: {
    walking: string;
    motorbike: string;
    car: string;
    distanceKm: string;
    nearestLandmarks: string[];
  };
  contactPerson: {
    picName: string;
    role: string;
    whatsappNumber: string;
    displayPhone: string;
    operatingHours: string;
    instagramAccount?: string;
  };
  gallery: { url: string; title: string; desc?: string; category: 'kamar' | 'fasilitas' | 'lingkungan' }[];
  roomTypes: RoomType[];
  facilities: FacilityGroup[];
  importantNote?: {
    title: string;
    description: string;
    highlights?: string[];
  };
  rules: { title: string; desc: string; icon: string }[];
  faqs: { question: string; answer: string }[];
  promoInfo?: {
    title: string;
    badge: string;
    discountText: string;
    expiryDate: string;
  };
}

export interface PlatformConfig {
  name: string;
  tagline: string;
  description: string;
  instagram: {
    handle: string;
    url: string;
  };
  teamContact: {
    email: string;
    whatsappNumber: string;
    displayPhone: string;
  };
  targetCampus: string;
  targetAudience: string;
}

export const platformConfig: PlatformConfig = {
  name: "Kos Connect",
  tagline: "Mengkoneksikan Mahasiswa PU dengan Kos Incaran Terbaik",
  description: "Platform terpercaya anak President University untuk menemukan hunian kos nyaman, aman, dan strategis setelah move out dari asrama (dormy).",
  instagram: {
    handle: "@kost.connect",
    url: "https://instagram.com/kost.connect"
  },
  teamContact: {
    email: "kosconnect.pu@gmail.com",
    whatsappNumber: "6285712345678",
    displayPhone: "+62 857-1234-5678"
  },
  targetCampus: "President University (PU)",
  targetAudience: "Mahasiswa President University yang move-out dari Dormitory / Asrama"
};

export const kosPartners: KosItem[] = [
  {
    id: "kos-abs",
    name: "Kos ABS",
    slug: "kos-abs-president-university",
    verified: true,
    kosCategory: "Hunian Pribadi • Tanpa Fasilitas Bersama",
    partnerStatus: "Official Partner #1",
    badgeText: "Mitra Resmi Terverifikasi Kos Connect",
    hasDurationDiscounts: true,
    tagline: "Kamar AC Nyaman & Kamar Mandi Dalam Pribadi Dekat Kampus President University",
    description: "Kos ABS adalah mitra resmi pertama Kos Connect yang telah diverifikasi kelayakan fasilitas, kebersihan, dan keamanannya untuk mahasiswa President University. Berlokasi strategis di kawasan tenang, hanya sekitar 1.3 km dari kampus PU, dilengkapi fasilitas kamar mandi dalam luas 1.2 x 3 m, AC dingin, dan kasur Royal Foam yang siap pakai langsung setelah move out dari dormy.",
    address: "Jl. Simprug Garden Raya, Jababeka II, Cikarang Utara, Kab. Bekasi (Dekat Kampus President University)",
    area: "Simprug / Jababeka II, Cikarang Utara",
    mapsUrl: "https://maps.google.com/?q=President+University+Cikarang",
    distanceToCampus: {
      distanceKm: "1.3 km",
      walking: "12 - 15 Menit jalan kaki santai",
      motorbike: "4 - 5 Menit via Simprug Raya (Ojek Online)",
      car: "6 Menit",
      nearestLandmarks: [
        "Kampus Utama President University (PU)",
        "Dormitory PU (Student Housing)",
        "Hollywood Junction & Cinema XXI",
        "Pujasera & Kawasan Kuliner Simprug",
        "Minimarket Indomaret / Alfamart (150m)"
      ]
    },
    contactPerson: {
      picName: "Pengelola Kos ABS",
      role: "Person in Charge (PIC) & Operasional Kos ABS",
      whatsappNumber: "6281288899900",
      displayPhone: "+62 812-8889-9900",
      operatingHours: "Setiap Hari (08.00 - 20.00 WIB)",
      instagramAccount: "@kos_abs.official"
    },
    promoInfo: {
      title: "Special Move-Out Dormy PU Promo!",
      badge: "Promo Bebas Deposit",
      discountText: "Free WiFi High-Speed & Air Bersih • Tanpa Uang Deposit (Deposit Rp 0) untuk Mahasiswa President University",
      expiryDate: "Hingga 31 Desember 2026"
    },
    gallery: [
      {
        url: "/assets/rooms/kamar-ac-utama.jpg",
        title: "Kamar Tidur Utama (AC, Jendela & Meja Belajar)",
        category: "kamar"
      },
      {
        url: "/assets/rooms/kamar-mandi-dalam.jpg",
        title: "Fasilitas Kamar Mandi Dalam (Shower, Bidet & Kloset Duduk)",
        category: "fasilitas"
      },
      {
        url: "/assets/rooms/kasur-dipan.jpg",
        title: "Kasur Empuk Royal Foam & Dipan Kayu Minimalis",
        category: "kamar"
      },
      {
        url: "/assets/rooms/lemari-pakaian.jpg",
        title: "Lemari Pakaian 2 Pintu Luas & Laci Berpengunci",
        category: "fasilitas"
      },
      {
        url: "/assets/rooms/meja-belajar.jpg",
        title: "Meja Belajar Ergonomis, Kursi & Laci Meja",
        category: "kamar"
      }
    ],
    roomTypes: [
      {
        id: "kamar-kamar-mandi-dalam",
        name: "Kamar dengan Fasilitas Kamar Mandi Dalam",
        shortName: "Kamar Mandi Dalam",
        tagline: "Kamar Full-Furnished AC, Kasur Busa Royal Foam, Lemari 2 Pintu Luas, Meja Belajar & Kamar Mandi Dalam Pribadi",
        badge: "Kamar Mandi Dalam",
        priceMonthly: 1500000,
        priceQuarterly: 4350000,
        priceSemester: 8500000,
        priceYearly: 16500000,
        deposit: 0,
        availableRooms: 3,
        availabilityLabel: "Sisa 3 Kamar",
        size: "3 x 3 Meter",
        bathroomSize: "1.2 x 3 Meter",
        bedType: "Royal Foam + Dipan",
        ac: true,
        bathroomInside: true,
        images: [
          "/assets/rooms/kamar-ac-utama.jpg",
          "/assets/rooms/kamar-mandi-dalam.jpg",
          "/assets/rooms/kasur-dipan.jpg",
          "/assets/rooms/lemari-pakaian.jpg",
          "/assets/rooms/meja-belajar.jpg"
        ],
        photoDetails: [
          {
            url: "/assets/rooms/kamar-ac-utama.jpg",
            title: "Kamar Utama (3 x 3 m) & Pendingin AC",
            desc: "Ukuran 3 x 3 m dengan AC Sharp dingin, jendela bergorden abu-abu, meja belajar & stopkontak",
            thumbLabel: "Kamar"
          },
          {
            url: "/assets/rooms/kamar-mandi-dalam.jpg",
            title: "Kamar Mandi Dalam Luas (1.2 x 3 m)",
            desc: "Ukuran lega 1.2 x 3 meter dilengkapi shower lancar, jet washer bidet, dan kloset duduk",
            thumbLabel: "K. Mandi"
          },
          {
            url: "/assets/rooms/kasur-dipan.jpg",
            title: "Kasur Busa Royal Foam & Dipan",
            desc: "Kasur empuk nyaman dengan dipan kayu minimalis dan sandaran kepala",
            thumbLabel: "Kasur"
          },
          {
            url: "/assets/rooms/lemari-pakaian.jpg",
            title: "Lemari Pakaian 2 Pintu Luas",
            desc: "Dilengkapi rak bertingkat, tiang gantungan kokoh, dan laci berpengunci",
            thumbLabel: "Lemari"
          },
          {
            url: "/assets/rooms/meja-belajar.jpg",
            title: "Meja Belajar Mahasiswa & Kursi",
            desc: "Meja kerja/belajar ergonomis dengan laci penyimpanan dan kursi putih",
            thumbLabel: "Meja"
          }
        ],
        keyFeatures: [
          "Ukuran Kamar 3 x 3 Meter (Tertata Rapi & Full-Furnished)",
          "Kamar Mandi Dalam Luas 1.2 x 3 Meter (Shower + Kloset Duduk)",
          "AC Dingin 0.5 PK Terawat & Hemat Listrik",
          "Free WiFi Fiber Optic Unlimited High-Speed",
          "Free Air Bersih & Iuran Sampah Lingkungan",
          "Tanpa Uang Deposit (Deposit Rp 0)",
          "Kasur Busa Royal Foam Nyaman + Dipan Kayu",
          "Lemari Pakaian 2 Pintu (Gantungan & Laci Kunci)",
          "Meja Belajar Ergonomis + Kursi Sandaran + Laci Meja",
          "Jendela Luar & Gorden Privasi Abu-abu",
          "Privasi Terjaga (Tanpa Fasilitas Bersama)"
        ],
        roomFacilities: [
          "Kamar Mandi Dalam Luas 1.2 x 3 Meter (Shower, Jet Washer/Bidet Spray & Kloset Duduk)",
          "Ukuran Kamar Tidur 3 x 3 Meter Nyaman & Siap Huni",
          "Pendingin Ruangan (AC Split Dingin)",
          "Free Akses WiFi Fiber Optic Unlimited",
          "Free Biaya Pemakaian Air Bersih",
          "Bebas Uang Deposit (Deposit Rp 0)",
          "Kasur Busa Nyaman Royal Foam",
          "Dipan Kayu Minimalis dengan Sandaran Kepala",
          "Lemari Pakaian Kayu 2 Pintu (Rak Bertingkat, Tiang Gantungan & Laci Berpengunci)",
          "Meja Belajar Ergonomis Mahasiswa + Kursi Sandaran Putih + Laci Meja",
          "Jendela Kamar Luar dengan Gorden Minimalis Abu-abu",
          "Stopkontak Listrik Tepat Dekat Meja Belajar & Kasur",
          "Token Listrik Mandiri (Bisa isi sesuai kebutuhan)"
        ]
      }
    ],
    facilities: [
      {
        category: "Kenyamanan Kamar Mandi Dalam",
        icon: "Bed",
        items: [
          { name: "Kamar Mandi Dalam Pribadi", desc: "Shower air bersih lancar, jet washer/bidet spray, dan kloset duduk bersih di dalam kamar.", icon: "Bath" },
          { name: "Full Furnished Siap Huni", desc: "Kasur Royal Foam, dipan kayu minimalis, lemari 2 pintu, meja belajar & kursi siap pakai.", icon: "Sparkles" },
          { name: "AC Sejuk & Dingin", desc: "Unit pendingin AC terawat rutin, nyaman untuk istirahat dan nugas kuliah.", icon: "Wind" },
          { name: "Token Listrik Mandiri", desc: "Tiap kamar memiliki meteran token terpisah, pengeluaran listrik terkontrol bebas boros.", icon: "Zap" }
        ]
      },
      {
        category: "Layanan, Konektivitas & Keamanan Kos",
        icon: "ShieldCheck",
        items: [
          { name: "Free WiFi Fiber Optic High-Speed", desc: "Koneksi internet kencang dan stabil tanpa biaya tambahan untuk Zoom, streaming & submit tugas.", icon: "Wifi" },
          { name: "Free Air Bersih & Iuran Sampah", desc: "Biaya air bersih dan kebersihan lingkungan sudah termasuk dalam sewa bulanan.", icon: "Droplets" },
          { name: "Bebas Biaya Deposit (Rp 0)", desc: "Mahasiswa tidak dibebani uang jaminan deposit saat mulai sewa kamar.", icon: "BadgePercent" },
          { name: "CCTV 24 Jam & Gerbang Mandiri", desc: "Kamera pengawas aktif di area gerbang dan lorong, serta kunci gerbang mandiri untuk akses 24 jam.", icon: "KeyRound" }
        ]
      }
    ],
    importantNote: {
      title: "Catatan Penting Hunian Kos ABS",
      description: "Kos ABS mengutamakan kenyamanan & privasi kamar tidur pribadi dengan kamar mandi dalam. Kos ini tidak menyediakan fasilitas bersama (tanpa dapur/kulkas bersama) dan tidak menyediakan area parkir kendaraan. Sangat ideal untuk mahasiswa yang menginginkan lingkungan kos yang tenang, hening, bersih, bebas antri fasilitas, dan dekat dengan kampus President University (±12 menit jalan santai / naik transportasi online)."
    },
    rules: [
      {
        title: "Akses Mandiri 24 Jam (Kunci Sendiri)",
        desc: "Setiap penghuni dibekali kunci gerbang sendiri sehingga tidak terkunci jika ada kegiatan kampus atau tugas kelompok hingga malam hari.",
        icon: "Key"
      },
      {
        title: "Toleransi & Ketenangan Belajar",
        desc: "Menjaga ketenangan pada jam istirahat malam (pukul 22.00 WIB ke atas) demi kenyamanan rekan mahasiswa lain yang sedang istirahat/ujian.",
        icon: "VolumeX"
      },
      {
        title: "Kebersihan Kamar & Lorong",
        desc: "Wajib menjaga kebersihan kamar masing-masing dan membuang sampah pada tempat penampungan yang telah disediakan.",
        icon: "Trash2"
      },
      {
        title: "Privasi & Keamanan Bersama",
        desc: "Menjaga ketertiban lingkungan kos. Dilarang membawa obat-obatan terlarang, miras, atau membuat keributan yang mengganggu penghuni lain.",
        icon: "ShieldAlert"
      }
    ],
    faqs: [
      {
        question: "Apakah mahasiswa baru atau yang baru keluar dari Dormy PU bisa langsung masuk?",
        answer: "Bisa banget! Kos ABS memang dirancang sebagai hunian transisi utama bagi mahasiswa President University setelah selesai masa wajib asrama (dormitory). Kamar sudah full-furnished, kamu tinggal bawa koper dan perlengkapan pribadi saja."
      },
      {
        question: "Berapa jarak sebenarnya dari Kos ABS ke President University?",
        answer: "Sangat dekat, hanya sekitar 1.2 - 1.4 km ke Main Campus PU (sekitar 4-5 menit naik ojek online, atau 12 menit jalan santai lewat jalur Simprug)."
      },
      {
        question: "Apakah harga sewa sudah termasuk WiFi dan air, serta apakah ada deposit?",
        answer: "Ya! Harga sewa Rp 1.500.000/bulan sudah include Free WiFi fiber optic unlimited, free air bersih, dan iuran sampah lingkungan. Selain itu, sewa di Kos ABS TANPA DEPOSIT (Deposit Rp 0). Untuk listrik menggunakan sistem token mandiri per kamar sehingga pengeluaran listrik terkontrol sesuai kebutuhanmu."
      },
      {
        question: "Apakah ada fasilitas dapur bersama, kulkas bersama, atau area parkir kendaraan?",
        answer: "Tidak ada. Kos ABS difokuskan khusus sebagai hunian kamar tidur pribadi dengan kamar mandi dalam yang tenang, bersih, dan privat. Di sini tidak ada fasilitas bersama (tidak ada dapur/kulkas bersama) dan tidak menyediakan area parkir kendaraan. Lokasinya sangat dekat dengan President University (hanya sekitar 1.3 km), sehingga mahasiswa biasa jalan kaki santai atau menggunakan transportasi online."
      },
      {
        question: "Bagaimana cara booking dan apakah bisa survei lokasi dulu?",
        answer: "Sangat bisa! Kamu bisa klik tombol 'Jadwalkan Survei' atau 'Booking via WhatsApp' di bawah. Tim Kos Connect atau PIC Kos ABS akan menemani kamu melihat langsung kondisi kamar dan fasilitas sebelum memutuskan sewa."
      },
      {
        question: "Bisa bayar per 3 bulan atau per semester?",
        answer: "Bisa! Pembayaran per 3 bulan (kuartal), per semester (6 bulan), atau per tahun mendapatkan potongan harga spesial untuk mahasiswa President University."
      }
    ]
  },

  {
    id: "kos-campur-mitra-2",
    name: "Kos Campur (Mitra #2)",
    slug: "kos-campur-president-university",
    verified: true,
    kosCategory: "Kos Campur • Smart TV & Water Heater",
    partnerStatus: "Official Partner #2 • Kos Campur",
    badgeText: "Mitra Resmi Baru • Kos Campur Full-Furnished",
    pricePeriodLabel: "Tarif Per April 2026",
    priceDisclaimer: "Harga sewa dapat berubah sewaktu-waktu. Belum termasuk listrik (token per kamar).",
    hasDurationDiscounts: false,
    depositRefundNote: "Deposit Rp 1.000.000 (dikembalikan setelah checkout).",
    bookingFeePolicy: "Biaya booking kamar 50% harga sewa kamar (otomatis dihitung sebagai bagian dari deposit saat check-in). Selama belum ada pembayaran booking, kamar tidak dapat di-keep.",
    tagline: "Kos Campur Modern dengan Smart TV, Water Heater, Mesin Cuci Umum, Dapur & Free Cuci AC Berkala",
    description: "Pilihan kos campur modern dengan 3 varian kamar (Deluxe, Standard 1, Standard 2). Setiap kamar dilengkapi Smart TV, AC dingin dengan gratis cuci AC tiap 4–5 bulan, serta kamar mandi dalam ber-Water Heater. Tersedia pula fasilitas bersama lengkap mulai dari dapur bersama, kulkas 2 pintu GEA, dispenser air, mesin cuci umum & jemuran rooftop, hingga parkir motor.",
    address: "Jl. Simprug Garden Raya, Jababeka II, Cikarang Utara, Kab. Bekasi (Dekat Kampus President University)",
    area: "Simprug / Jababeka II, Cikarang Utara",
    mapsUrl: "https://maps.google.com/?q=President+University+Cikarang",
    distanceToCampus: {
      distanceKm: "1.3 km",
      walking: "12 - 15 Menit jalan kaki santai",
      motorbike: "4 - 5 Menit via Simprug Raya (Ojek Online)",
      car: "6 Menit",
      nearestLandmarks: [
        "Kampus Utama President University (PU)",
        "Dormitory PU (Student Housing)",
        "Hollywood Junction & Cinema XXI",
        "Pujasera & Kawasan Kuliner Simprug",
        "Minimarket Indomaret / Alfamart (150m)"
      ]
    },
    contactPerson: {
      picName: "Pengelola Kos & Tim Kos Connect",
      role: "Person in Charge (PIC) Kos Campur",
      whatsappNumber: "6281288899900",
      displayPhone: "+62 812-8889-9900",
      operatingHours: "Setiap Hari (08.00 - 20.00 WIB)",
      instagramAccount: "@kost.connect"
    },
    promoInfo: {
      title: "Fasilitas Premium All-In Per April 2026",
      badge: "Free Cuci AC 4-5 Bln",
      discountText: "Sudah termasuk Air, Water Heater, Smart TV, WiFi Unlimited, Mesin Cuci Umum & FREE Cuci AC tiap 4–5 bulan",
      expiryDate: "Tarif Per April 2026 (Dapat berubah sewaktu-waktu)"
    },
    gallery: [
      {
        url: "/assets/rooms/kos-campur/fasilitas-kolase.jpg",
        title: "Ringkasan Fasilitas Umum Lengkap (8 Area)",
        desc: "Dapur bersama, balkon kaca, tangga rapi, koridor, kulkas 2 pintu, laundry rooftop, parkir motor & dispenser",
        category: "fasilitas"
      },
      {
        url: "/assets/rooms/kos-campur/fasilitas-kulkas-gea.jpg",
        title: "Kulkas Bersama 2 Pintu (GEA)",
        desc: "Kulkas besar 2 pintu bersih untuk penyimpanan bahan makanan & minuman penghuni",
        category: "fasilitas"
      },
      {
        url: "/assets/rooms/kos-campur/fasilitas-laundry-rooftop.jpg",
        title: "Mesin Cuci Umum & Jemuran Rooftop",
        desc: "Area rooftop terbuka & lega dilengkapi mesin cuci umum, kursi tunggu, serta rak jemur",
        category: "fasilitas"
      },
      {
        url: "/assets/rooms/kos-campur/fasilitas-koridor-token.jpg",
        title: "Koridor Rapi, Rak Sepatu & Token Tiap Kamar",
        desc: "Lorong terang berpenerangan modern, rak sepatu tertata depan pintu, CCTV, dan meteran token mandiri",
        category: "lingkungan"
      },
      {
        url: "/assets/rooms/kos-campur/fasilitas-balkon.jpg",
        title: "Balkon Cahaya Alami & Pintu Kaca",
        desc: "Sirkulasi udara segar di lantai atas dengan pintu kaca tinggi menghadap area luar",
        category: "lingkungan"
      },
      {
        url: "/assets/rooms/kos-campur/fasilitas-tangga.jpg",
        title: "Akses Tangga Rapi & Modern",
        desc: "Tangga ber-railing besi hitam kokoh dan keramik bersih menuju tiap lantai",
        category: "lingkungan"
      }
    ],
    roomTypes: [
      {
        id: "kos2-deluxe",
        name: "Kamar Tipe Deluxe (Smart TV & Water Heater)",
        shortName: "Deluxe",
        tagline: "Tipe paling lega dengan lemari pakaian 2 pintu, cermin estetis oval, Smart TV, meja kerja & kursi Eames",
        badge: "Tipe Deluxe",
        priceMonthly: 1680000,
        deposit: 1000000,
        bookingFeePercent: 50,
        availabilityLabel: "Tanya Ketersediaan",
        size: "Kamar Luas + Lemari 2 Pintu",
        bedType: "Single Bed + Dipan Laci",
        ac: true,
        bathroomInside: true,
        images: [
          "/assets/rooms/kos-campur/deluxe-kamar-luas.jpg",
          "/assets/rooms/kos-campur/deluxe-smart-tv.jpg",
          "/assets/rooms/kos-campur/deluxe-kamar-mandi.jpg"
        ],
        photoDetails: [
          {
            url: "/assets/rooms/kos-campur/deluxe-kamar-luas.jpg",
            title: "Kamar Tipe Deluxe (Tampak Luas)",
            desc: "Dilengkapi lemari pakaian 2 pintu tinggi, cermin oval dinding, meja kerja & kursi putih, serta dipan laci kayu",
            thumbLabel: "Kamar"
          },
          {
            url: "/assets/rooms/kos-campur/deluxe-smart-tv.jpg",
            title: "Smart TV & Jendela Roller Blind",
            desc: "Smart TV terpasang di dinding menghadap kasur, jendela dengan roller blind minimalis dan stopkontak",
            thumbLabel: "Smart TV"
          },
          {
            url: "/assets/rooms/kos-campur/deluxe-kamar-mandi.jpg",
            title: "Kamar Mandi Dalam + Water Heater",
            desc: "Kamar mandi dalam bersih berkeramik modern lengkap dengan kloset duduk, shower, rak handuk & water heater",
            thumbLabel: "K. Mandi"
          }
        ],
        keyFeatures: [
          "Smart TV + WiFi Unlimited",
          "Kamar Mandi Dalam + Water Heater & Exhaust Fan",
          "AC Dingin + FREE Cuci AC Berkala (4–5 Bulan)",
          "Lemari Pakaian 2 Pintu Tinggi + Cermin Dinding Oval",
          "Dipan Kayu dengan Laci Penyimpanan + Kasur & Bantal",
          "Meja Belajar/Kerja + Kursi Estetis + Nakas Rak",
          "Sudah Termasuk Air Bersih & Akses Mesin Cuci Umum",
          "Akses Dapur Bersama, Kulkas 2 Pintu & Parkir Motor"
        ],
        roomFacilities: [
          "Smart TV Dinding + Akses WiFi Unlimited High-Speed",
          "Kamar Mandi Dalam Pribadi (Water Heater, Shower, Jet Washer & Kloset Duduk)",
          "AC Split Dingin + FREE Biaya Cuci AC Setiap 4–5 Bulan",
          "Sudah Termasuk Biaya Pemakaian Air Bersih",
          "Lemari Pakaian 2 Pintu Tinggi & Cermin Oval Minimalis",
          "Meja Belajar Ergonomis + Kursi Sandaran Putih + Rak Nakas Hitam",
          "Dipan Kayu Berlaci + Kasur Empuk + Jendela Roller Blind",
          "Akses Mesin Cuci Umum, Dapur Bersama, Kulkas GEA, Dispenser & Parkir Motor",
          "Token Listrik Mandiri Per Kamar (Tidak termasuk harga sewa)"
        ]
      },
      {
        id: "kos2-standard-1",
        name: "Kamar Tipe Standard 1 (Smart TV & Water Heater)",
        shortName: "Standard 1",
        tagline: "Kamar nyaman dengan kabinet dinding atas, meja kerja luas, kasur dipan berlaci, Smart TV & KM dalam ber-Water Heater",
        badge: "Standard 1",
        priceMonthly: 1550000,
        deposit: 1000000,
        bookingFeePercent: 50,
        availabilityLabel: "Tanya Ketersediaan",
        size: "Standard 1 • Full-Furnished",
        bedType: "Single Bed + Dipan Laci",
        ac: true,
        bathroomInside: true,
        videoUrl: "/assets/rooms/kos-campur/standard1-tour.mp4",
        videoLabel: "Video Room Tour Standard 1",
        images: [
          "/assets/rooms/kos-campur/standard1-kamar.jpg",
          "/assets/rooms/kos-campur/standard1-kamar-mandi.jpg"
        ],
        photoDetails: [
          {
            url: "/assets/rooms/kos-campur/standard1-kamar.jpg",
            title: "Kamar Tipe Standard 1 (Full-Furnished)",
            desc: "Dipan kayu berlaci dengan kasur, bantal & guling, meja belajar kayu + kursi, serta lemari kabinet dinding",
            thumbLabel: "Kamar"
          },
          {
            url: "/assets/rooms/kos-campur/standard1-kamar-mandi.jpg",
            title: "Kamar Mandi Dalam + Water Heater",
            desc: "Dilengkapi unit Water Heater listrik, shower, exhaust fan, gantungan handuk, kloset duduk & bidet",
            thumbLabel: "K. Mandi"
          }
        ],
        keyFeatures: [
          "Smart TV + WiFi Unlimited",
          "Kamar Mandi Dalam + Water Heater + Exhaust Fan",
          "AC Dingin + FREE Cuci AC Berkala (4–5 Bulan)",
          "Kabinet Lemari Gantung Dinding + Meja Kerja & Kursi",
          "Dipan Kayu Berlaci + Kasur + Bantal & Guling",
          "Sudah Termasuk Air Bersih & Akses Mesin Cuci Umum",
          "Akses Dapur Bersama, Kulkas 2 Pintu & Parkir Motor",
          "Tersedia Video Room Tour Asli Tipe Standard 1"
        ],
        roomFacilities: [
          "Smart TV + WiFi Unlimited High-Speed",
          "Kamar Mandi Dalam (Unit Water Heater, Shower, Jet Washer, Kloset Duduk & Exhaust Fan)",
          "AC Split Dingin + FREE Biaya Cuci AC Setiap 4–5 Bulan",
          "Sudah Termasuk Biaya Pemakaian Air Bersih",
          "Kabinet Lemari Gantung Dinding + Meja Belajar Luas & Kursi",
          "Dipan Kayu Berlaci Penyimpanan + Kasur, Bantal & Guling",
          "Akses Mesin Cuci Umum, Dapur Bersama, Kulkas GEA, Dispenser & Parkir Motor",
          "Token Listrik Mandiri Per Kamar (Tidak termasuk harga sewa)"
        ]
      },
      {
        id: "kos2-standard-2",
        name: "Kamar Tipe Standard 2 (Smart TV & Water Heater)",
        shortName: "Standard 2",
        tagline: "Pilihan paling hemat dengan fasilitas tetap lengkap: Smart TV, AC, Water Heater, kabinet gantung & meja belajar",
        badge: "Paling Hemat",
        priceMonthly: 1450000,
        deposit: 1000000,
        bookingFeePercent: 50,
        availabilityLabel: "Tanya Ketersediaan",
        size: "Standard 2 • Compact Cozy",
        bedType: "Single Bed + Dipan Kayu",
        ac: true,
        bathroomInside: true,
        images: [
          "/assets/rooms/kos-campur/standard2-kamar.jpg",
          "/assets/rooms/kos-campur/standard2-smart-tv.jpg",
          "/assets/rooms/kos-campur/standard2-ac-jendela.jpg",
          "/assets/rooms/kos-campur/standard2-kamar-mandi.jpg"
        ],
        photoDetails: [
          {
            url: "/assets/rooms/kos-campur/standard2-kamar.jpg",
            title: "Kamar Tipe Standard 2",
            desc: "Tata letak efisien dengan kasur, bantal & guling, meja belajar + kursi, serta lemari kabinet dinding",
            thumbLabel: "Kamar"
          },
          {
            url: "/assets/rooms/kos-campur/standard2-smart-tv.jpg",
            title: "Smart TV Dinding & Ventilasi",
            desc: "Smart TV terpasang rapi di bawah jendela ventilasi berbingkai hitam yang terang",
            thumbLabel: "Smart TV"
          },
          {
            url: "/assets/rooms/kos-campur/standard2-ac-jendela.jpg",
            title: "Unit AC Split & Roller Blind",
            desc: "AC dingin dengan roller blind privasi, stopkontak di sisi kasur, dan akses langsung pintu lorong",
            thumbLabel: "AC"
          },
          {
            url: "/assets/rooms/kos-campur/standard2-kamar-mandi.jpg",
            title: "Kamar Mandi Dalam + Water Heater",
            desc: "Kamar mandi dalam pribadi dilengkapi Water Heater, shower, kloset duduk & bidet spray",
            thumbLabel: "K. Mandi"
          }
        ],
        keyFeatures: [
          "Harga Paling Terjangkau (Rp 1.450.000 / bulan)",
          "Smart TV + WiFi Unlimited",
          "Kamar Mandi Dalam + Water Heater",
          "AC Dingin + FREE Cuci AC Berkala (4–5 Bulan)",
          "Kabinet Lemari Gantung + Meja Belajar & Kursi",
          "Sudah Termasuk Air Bersih & Akses Mesin Cuci Umum",
          "Akses Dapur Bersama, Kulkas 2 Pintu & Parkir Motor"
        ],
        roomFacilities: [
          "Smart TV + WiFi Unlimited High-Speed",
          "Kamar Mandi Dalam (Water Heater, Shower, Jet Washer & Kloset Duduk)",
          "AC Split Dingin + FREE Biaya Cuci AC Setiap 4–5 Bulan",
          "Sudah Termasuk Biaya Pemakaian Air Bersih",
          "Kabinet Lemari Dinding + Meja Belajar + Kursi",
          "Dipan Kayu + Kasur Nyaman + Bantal & Guling",
          "Jendela Roller Blind & Stopkontak Strategis",
          "Akses Mesin Cuci Umum, Dapur Bersama, Kulkas GEA, Dispenser & Parkir Motor",
          "Token Listrik Mandiri Per Kamar (Tidak termasuk harga sewa)"
        ]
      }
    ],
    facilities: [
      {
        category: "Fasilitas Kamar Pribadi (Semua Tipe)",
        icon: "Bed",
        items: [
          { name: "Smart TV & WiFi Unlimited", desc: "Setiap kamar sudah dilengkapi Smart TV dinding dan WiFi unlimited berkecepatan stabil.", icon: "Tv" },
          { name: "Water Heater & Kamar Mandi Dalam", desc: "Kamar mandi dalam bersih lengkap dengan pemanas air (Water Heater), shower, dan kloset duduk.", icon: "Bath" },
          { name: "AC Dingin + FREE Cuci AC 4–5 Bulan", desc: "Pendingin ruangan dirawat berkala dengan gratis servis/cuci AC setiap 4–5 bulan.", icon: "Wind" },
          { name: "Sudah Termasuk Air • Token Listrik Mandiri", desc: "Biaya air bersih sudah include sewa bulanan. Listrik menggunakan token mandiri di masing-masing kamar.", icon: "Zap" }
        ]
      },
      {
        category: "Fasilitas Bersama & Area Umum Kos",
        icon: "ShieldCheck",
        items: [
          { name: "Dapur Bersama & Dispenser Air", desc: "Dapur rapi dilengkapi kompor gas 2 tungku, wastafel, rak piring, dan dispenser air minum bersama.", icon: "Utensils" },
          { name: "Kulkas 2 Pintu Bersama (GEA)", desc: "Kulkas side-by-side berukuran besar untuk menyimpan stok makanan & minuman mahasiswa.", icon: "Refrigerator" },
          { name: "Mesin Cuci Umum & Rooftop Jemuran", desc: "Area rooftop lega dengan fasilitas mesin cuci umum gratis pakai dan area jemur terbuka.", icon: "Sparkles" },
          { name: "Parkir Motor Beratap, Rak Sepatu & CCTV", desc: "Area parkir motor aman beratap kanopi, lorong dengan rak sepatu depan kamar, dan pengawasan CCTV.", icon: "KeyRound" }
        ]
      }
    ],
    importantNote: {
      title: "Ketentuan Sewa, Deposit & Booking Fee (Per April 2026)",
      description: "Berlaku untuk seluruh tipe kamar (Deluxe, Standard 1, Standard 2). Deposit sebesar Rp 1.000.000 akan dikembalikan penuh setelah checkout sesuai ketentuan kos. Untuk mengunci/keep kamar diperlukan pembayaran booking fee sebesar 50% harga sewa kamar yang langsung dihitung sebagai bagian dari deposit saat check-in. Selama belum ada pembayaran booking, kamar tidak dapat di-keep.",
      highlights: [
        "Sudah Termasuk: Air, Water Heater, Smart TV, WiFi Unlimited, Mesin Cuci Umum & FREE Cuci AC 4–5 Bulan",
        "Belum Termasuk: Listrik (Token per kamar)",
        "Deposit: Rp 1.000.000 (Dikembalikan setelah checkout)",
        "Booking Fee 50% Harga Sewa Kamar (Dihitung sebagai bagian deposit saat check-in)",
        "Harga sewa dapat berubah sewaktu-waktu"
      ]
    },
    rules: [
      {
        title: "Kos Campur Tertib & Saling Menghormati",
        desc: "Merupakan hunian kos campur yang mengutamakan kenyamanan, etika bermasyarakat, dan ketenangan seluruh penghuni.",
        icon: "Users"
      },
      {
        title: "Pembayaran Booking untuk Keep Kamar",
        desc: "Booking fee 50% dari harga sewa kamar langsung masuk ke hitungan deposit saat check-in. Kamar tidak dapat di-keep sebelum pembayaran booking diterima.",
        icon: "BadgePercent"
      },
      {
        title: "Kebersihan Dapur, Kulkas & Mesin Cuci Bersama",
        desc: "Bersihkan kembali peralatan dapur, wastafel, dan area mesin cuci setelah digunakan demi kenyamanan bersama.",
        icon: "Trash2"
      },
      {
        title: "Keamanan & Kerapian Lorong",
        desc: "Simpan alas kaki pada rak sepatu depan kamar, patuhi jam tenang malam, dan dilarang keras membawa barang terlarang/miras.",
        icon: "ShieldAlert"
      }
    ],
    faqs: [
      {
        question: "Apa perbedaan kamar Deluxe, Standard 1, dan Standard 2?",
        answer: "Ketiganya sama-sama mendapatkan fasilitas Smart TV, Water Heater di kamar mandi dalam, AC (plus gratis cuci AC tiap 4–5 bulan), WiFi unlimited, air, dan akses seluruh fasilitas bersama. Perbedaannya terletak pada luas ruang, furnitur lemari (Deluxe menggunakan lemari 2 pintu tinggi & cermin oval, sedangkan Standard 1 & 2 menggunakan kabinet gantung dinding), serta posisi/ukuran tata letak kamar."
      },
      {
        question: "Bagaimana sistem Deposit dan Booking Fee 50%-nya?",
        answer: "Deposit kamar sebesar Rp 1.000.000 akan dikembalikan setelah checkout. Untuk booking/keep kamar sebelum masuk, cukup membayar booking fee sebesar 50% dari harga sewa kamar (misal Standard 1 = Rp 775.000). Uang booking tersebut langsung dihitung sebagai bagian dari deposit Rp 1.000.000 saat check-in, sehingga tidak hangus. Catatan: Selama belum pembayaran booking, kamar belum dapat di-keep."
      },
      {
        question: "Apakah kos ini menerima penghuni putra dan putri (Kos Campur)?",
        answer: "Ya, mitra ke-2 ini merupakan Kos Campur dengan lingkungan bersih, aman berpintu/koridor tertata, dan dilengkapi CCTV."
      },
      {
        question: "Apa saja yang sudah termasuk harga sewa dan apa yang di luar sewa?",
        answer: "Sudah termasuk: Air bersih, Water Heater, Smart TV, WiFi unlimited, pemakaian mesin cuci umum, akses dapur & kulkas bersama, serta FREE cuci AC tiap 4–5 bulan. Yang belum termasuk hanya pemakaian listrik (sistem token mandiri per kamar)."
      },
      {
        question: "Apakah harga sewa bisa berubah sewaktu-waktu?",
        answer: "Betul, daftar harga Deluxe Rp 1.680.000, Standard 1 Rp 1.550.000, dan Standard 2 Rp 1.450.000 berlaku per April 2026 dan dapat berubah sewaktu-waktu mengikuti kebijakan pengelola."
      }
    ]
  }
];

export const getFeaturedKos = (): KosItem => {
  return kosPartners[0];
};

export const getAllKos = (): KosItem[] => {
  return kosPartners;
};

export const getKosById = (id: string): KosItem | undefined => {
  return kosPartners.find((kos) => kos.id === id);
};
