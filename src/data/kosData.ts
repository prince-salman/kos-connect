// Data master Kos Connect
// Mendukung multi-kos (Kos ABS, Kos Campur Mitra #2, Kos Roro Jonggrang, Kos Bang Jun)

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
  deposit?: number;
  depositLabel?: string;
  bookingFeePercent?: number;
  availableRooms?: number;
  availabilityLabel?: string;
  includedPillText?: string;
  size: string;
  bathroomSize?: string;
  bedType: string;
  specPills?: { label: string; value: string }[];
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
  shortCode: string;
  slug: string;
  verified: boolean;
  kosCategory: string;
  shortBadge: string;
  partnerStatus: string;
  badgeText: string;
  pricePeriodLabel?: string;
  priceDisclaimer?: string;
  hasDurationDiscounts: boolean;
  calculatorSummaryText?: string;
  bookingSubtitleHint?: string;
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
    shortCode: "ABS",
    slug: "kos-abs-president-university",
    verified: true,
    kosCategory: "Hunian Pribadi • Tanpa Fasilitas Bersama",
    shortBadge: "Tanpa Deposit",
    partnerStatus: "Official Partner #1",
    badgeText: "Mitra Resmi Terverifikasi Kos Connect",
    hasDurationDiscounts: true,
    calculatorSummaryText: "Free WiFi & Air Bersih • Tanpa Uang Deposit • Listrik Token Mandiri",
    bookingSubtitleHint: "⚡ Bisa jadwalkan survei lokasi langsung sebelum fix sewa.",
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
        category: "kamar"
      },
      {
        url: "/assets/rooms/kasur-dipan.jpg",
        title: "Kasur Empuk Royal Foam & Dipan Kayu Minimalis",
        category: "kamar"
      },
      {
        url: "/assets/rooms/lemari-pakaian.jpg",
        title: "Lemari Pakaian 2 Pintu Luas & Laci Berpengunci",
        category: "kamar"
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
        depositLabel: "Tanpa Deposit (Rp 0)",
        includedPillText: "Free WiFi & Air",
        availableRooms: 3,
        availabilityLabel: "Sisa 3 Kamar",
        size: "3 x 3 Meter",
        bathroomSize: "1.2 x 3 Meter",
        bedType: "Royal Foam + Dipan",
        specPills: [
          { label: "Ukuran Kamar", value: "3 x 3 Meter" },
          { label: "K. Mandi Dalam", value: "1.2 x 3 Meter" },
          { label: "Tipe Kasur", value: "Royal Foam + Dipan" }
        ],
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
    shortCode: "K2",
    slug: "kos-campur-president-university",
    verified: true,
    kosCategory: "Kos Campur • Smart TV & Water Heater",
    shortBadge: "Kos Campur",
    partnerStatus: "Official Partner #2 • Kos Campur",
    badgeText: "Mitra Resmi • Kos Campur Full-Furnished",
    pricePeriodLabel: "Tarif Per April 2026",
    priceDisclaimer: "Harga sewa dapat berubah sewaktu-waktu. Belum termasuk listrik (token per kamar).",
    hasDurationDiscounts: false,
    calculatorSummaryText: "Include Air, Water Heater, Smart TV, WiFi, Mesin Cuci & Free Cuci AC • Listrik Token",
    bookingSubtitleHint: "⚡ Selama belum pembayaran booking 50%, kamar belum dapat di-keep.",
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
        depositLabel: "Deposit: Rp 1.000.000",
        bookingFeePercent: 50,
        includedPillText: "Include WiFi, Air & TV",
        availabilityLabel: "Tanya Ketersediaan",
        size: "Kamar Luas + Lemari 2 Pintu",
        bedType: "Single Bed + Dipan Laci",
        specPills: [
          { label: "Tipe / Ruang", value: "Deluxe • Luas" },
          { label: "Kamar Mandi", value: "Dalam + Water Heater" },
          { label: "Hiburan & WiFi", value: "Smart TV + WiFi" }
        ],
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
        depositLabel: "Deposit: Rp 1.000.000",
        bookingFeePercent: 50,
        includedPillText: "Include WiFi, Air & TV",
        availabilityLabel: "Tanya Ketersediaan",
        size: "Standard 1 • Full-Furnished",
        bedType: "Single Bed + Dipan Laci",
        specPills: [
          { label: "Tipe / Ruang", value: "Standard 1" },
          { label: "Kamar Mandi", value: "Dalam + Water Heater" },
          { label: "Hiburan & WiFi", value: "Smart TV + WiFi" }
        ],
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
        depositLabel: "Deposit: Rp 1.000.000",
        bookingFeePercent: 50,
        includedPillText: "Include WiFi, Air & TV",
        availabilityLabel: "Tanya Ketersediaan",
        size: "Standard 2 • Compact Cozy",
        bedType: "Single Bed + Dipan Kayu",
        specPills: [
          { label: "Tipe / Ruang", value: "Standard 2" },
          { label: "Kamar Mandi", value: "Dalam + Water Heater" },
          { label: "Hiburan & WiFi", value: "Smart TV + WiFi" }
        ],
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
  },

  {
    id: "kos-roro-jonggrang",
    name: "Kos Roro Jonggrang",
    shortCode: "RJ",
    slug: "kos-roro-jonggrang-president-university",
    verified: true,
    kosCategory: "Khusus Putri (Cewek) • Belakang PLN",
    shortBadge: "Khusus Putri • Sisa 1 Kamar",
    partnerStatus: "Official Partner #3 • Khusus Putri",
    badgeText: "Mitra Resmi • Kos Khusus Putri Dekat Kampus PU",
    hasDurationDiscounts: false,
    calculatorSummaryText: "Free WiFi & Air Bersih • Dapur Kompor & Kulkas Bersama • Token Listrik Mandiri",
    bookingSubtitleHint: "⚡ Hanya tersisa 1 kamar tersedia — langsung hubungi PIC untuk survei atau booking.",
    tagline: "Kos Khusus Putri Belakang PLN — Hanya 7 Menit Jalan Kaki ke Kampus President University",
    description: "Kos Roro Jonggrang adalah pilihan kos khusus mahasiswi (putri) yang sangat strategis tepat di area belakang PLN, hanya sekitar 7 menit berjalan kaki menuju kampus President University. Dilengkapi kamar AC, kamar mandi dalam kloset duduk, lemari susun besar, meja, kursi, free WiFi & air, serta dapur bersama dengan kulkas dan kompor.",
    address: "Area Belakang PLN, Kawasan Kampus President University, Jababeka, Cikarang Utara",
    area: "Belakang PLN (Sekitar Kampus PU)",
    mapsUrl: "https://maps.google.com/?q=PLN+Jababeka+Cikarang",
    distanceToCampus: {
      distanceKm: "± 550 m",
      walking: "Sekitar 7 Menit jalan kaki ke kampus",
      motorbike: "2 - 3 Menit naik motor / ojek online",
      car: "4 Menit",
      nearestLandmarks: [
        "Kantor PLN Cikarang / Jababeka",
        "Kampus Utama President University (PU)",
        "Area Kuliner & Minimarket Sekitar Kampus"
      ]
    },
    contactPerson: {
      picName: "Tim Kos Connect & Pengelola Kos Roro Jonggrang",
      role: "Person in Charge (PIC) Kos Roro Jonggrang",
      whatsappNumber: "6281288899900",
      displayPhone: "+62 812-8889-9900",
      operatingHours: "Setiap Hari (08.00 - 20.00 WIB)",
      instagramAccount: "@kost.connect"
    },
    promoInfo: {
      title: "Sisa 1 Kamar Kosong — Siap Survei & Huni!",
      badge: "Khusus Putri • Belakang PLN",
      discountText: "Hanya ±7 menit jalan kaki ke President University • Sudah termasuk Free WiFi & Air + Kulkas & Kompor Bersama",
      expiryDate: "Available 1 Kamar"
    },
    gallery: [
      {
        url: "/assets/rooms/roro-jonggrang/foto-1.jpg",
        title: "Kamar Tidur, Lemari Susun & Meja Rak Kayu",
        category: "kamar"
      },
      {
        url: "/assets/rooms/roro-jonggrang/foto-3.jpg",
        title: "Area Cermin Dinding & Akses Kamar Mandi Dalam",
        category: "kamar"
      },
      {
        url: "/assets/rooms/roro-jonggrang/foto-2.jpg",
        title: "Kamar Mandi Dalam Pribadi (Kloset Duduk & Bidet)",
        category: "kamar"
      }
    ],
    roomTypes: [
      {
        id: "roro-jonggrang-putri",
        name: "Kamar Putri AC + Kamar Mandi Dalam",
        shortName: "Kamar Putri",
        tagline: "Khusus mahasiswi • Kamar AC rapi berlantai marmer, lemari susun 4 tingkat, meja & kursi, KM dalam + dapur bersama",
        badge: "Khusus Putri",
        priceMonthly: 1300000,
        depositLabel: "Info Deposit via WA",
        includedPillText: "Free WiFi & Air",
        availableRooms: 1,
        availabilityLabel: "Available 1 Kamar",
        size: "Full-Furnished • Khusus Putri",
        bedType: "Kasur Nyaman + Lemari Susun",
        specPills: [
          { label: "Penghuni", value: "Khusus Putri (Cewek)" },
          { label: "Jarak ke PU", value: "±7 Menit Jalan Kaki" },
          { label: "Ketersediaan", value: "Available 1 Kamar" }
        ],
        ac: true,
        bathroomInside: true,
        images: [
          "/assets/rooms/roro-jonggrang/foto-1.jpg",
          "/assets/rooms/roro-jonggrang/foto-3.jpg",
          "/assets/rooms/roro-jonggrang/foto-2.jpg"
        ],
        photoDetails: [
          {
            url: "/assets/rooms/roro-jonggrang/foto-1.jpg",
            title: "Kamar Tidur & Lemari Pakaian 4 Susun",
            desc: "Lantai keramik motif marmer putih bersih, kasur nyaman, lemari 4 susun luas, meja kayu, serta remote AC",
            thumbLabel: "Kamar"
          },
          {
            url: "/assets/rooms/roro-jonggrang/foto-3.jpg",
            title: "Sudut Cermin Dinding & Pintu Kamar Mandi",
            desc: "Dilengkapi cermin panjang, meja/rak kayu tambahan, serta akses langsung ke kamar mandi dalam pribadi",
            thumbLabel: "Cermin"
          },
          {
            url: "/assets/rooms/roro-jonggrang/foto-2.jpg",
            title: "Kamar Mandi Dalam Pribadi (Kloset Duduk)",
            desc: "Kamar mandi dalam bersih berkeramik lengkap dengan kloset duduk, jet washer/bidet, rak gantung, ember & gayung",
            thumbLabel: "K. Mandi"
          }
        ],
        keyFeatures: [
          "Khusus Mahasiswi / Putri (Lingkungan Aman & Nyaman)",
          "Lokasi Strategis Belakang PLN (±7 Menit Jalan Kaki ke PU)",
          "Saat Ini Tersedia 1 Kamar Kosong Siap Masuk",
          "AC Dingin + Stopkontak Terjangkau",
          "Kamar Mandi Dalam Pribadi (Kloset Duduk + Jet Washer)",
          "Kasur, Lemari Pakaian Susun, Meja & Kursi",
          "Free WiFi & Free Air Bersih",
          "Token Listrik Isi Masing-Masing Per Kamar",
          "Fasilitas Bersama: Kulkas & Kompor Dapur"
        ],
        roomFacilities: [
          "Kasur Empuk + Seprai",
          "Lemari Pakaian Besar 4 Susun + Cermin Dinding",
          "Meja Belajar/Kerja & Kursi",
          "Pendingin Ruangan (AC Split)",
          "Kamar Mandi Dalam Pribadi (Kloset Duduk, Jet Washer, Ember & Gayung)",
          "Free WiFi & Free Biaya Air Bersih",
          "Token Listrik Isi Masing-Masing Per Kamar",
          "Akses Fasilitas Bersama: Kulkas & Kompor Memasak"
        ]
      }
    ],
    facilities: [
      {
        category: "Fasilitas Kamar Pribadi (Khusus Putri)",
        icon: "Bed",
        items: [
          { name: "Full-Furnished Kamar Putri", desc: "Sudah tersedia kasur, lemari susun 4 tingkat, meja, kursi, dan cermin dinding.", icon: "Sparkles" },
          { name: "Kamar Mandi Dalam & AC", desc: "AC sejuk di kamar serta kamar mandi dalam pribadi dengan kloset duduk & jet washer.", icon: "Bath" },
          { name: "Free WiFi & Air Bersih", desc: "Biaya WiFi dan pemakaian air sudah termasuk ke dalam harga sewa Rp 1.300.000/bulan.", icon: "Wifi" },
          { name: "Token Listrik Masing-Masing", desc: "Setiap kamar memakai meteran token mandiri sehingga bisa diisi sesuai pemakaian pribadi.", icon: "Zap" }
        ]
      },
      {
        category: "Fasilitas Bersama & Keunggulan Lokasi",
        icon: "ShieldCheck",
        items: [
          { name: "Kulkas Bersama", desc: "Tersedia kulkas bersama untuk menyimpan bahan makanan, minuman, atau bekal kuliah.", icon: "Refrigerator" },
          { name: "Kompor Dapur Bersama", desc: "Tersedia kompor bersama agar mahasiswi bisa masak praktis dan lebih hemat.", icon: "Utensils" },
          { name: "7 Menit Jalan Kaki ke Kampus PU", desc: "Berlokasi di belakang PLN, sangat dekat dan nyaman ditempuh jalan kaki ke kampus.", icon: "Navigation" },
          { name: "Lingkungan Khusus Putri", desc: "Lebih privat, tenang, dan terasa aman khusus bagi penghuni perempuan.", icon: "ShieldCheck" }
        ]
      }
    ],
    importantNote: {
      title: "Ringkasan Info Kos Roro Jonggrang (Khusus Putri)",
      description: "Berlokasi di belakang PLN dengan akses jalan kaki sekitar 7 menit ke Kampus President University. Saat ini tersisa 1 kamar tersedia dengan harga Rp 1.300.000/bulan (Free WiFi & Air, token listrik masing-masing, serta akses kulkas & kompor bersama)."
    },
    rules: [
      {
        title: "Khusus Penghuni Putri (Cewek)",
        desc: "Seluruh kamar di Kos Roro Jonggrang dikhususkan bagi mahasiswi / penghuni perempuan.",
        icon: "Users"
      },
      {
        title: "Token Listrik Isi Masing-Masing",
        desc: "Pengeluaran listrik dikontrol mandiri tiap kamar melalui token listrik pribadi.",
        icon: "Zap"
      },
      {
        title: "Kebersihan Dapur & Kulkas Bersama",
        desc: "Jaga kebersihan area kompor dan kulkas bersama setelah selesai memasak.",
        icon: "Trash2"
      },
      {
        title: "Kenyamanan & Ketertiban Kos",
        desc: "Saling menghormati jam istirahat sesama mahasiswi agar suasana tetap kondusif.",
        icon: "ShieldAlert"
      }
    ],
    faqs: [
      {
        question: "Apakah Kos Roro Jonggrang khusus cewek saja?",
        answer: "Betul, Kos Roro Jonggrang khusus putri (cewek), sehingga sangat aman dan nyaman untuk mahasiswi President University."
      },
      {
        question: "Berapa jarak jalan kaki ke kampus President University?",
        answer: "Lokasi kos berada di area belakang PLN dan bisa ditempuh sekitar 7 menit berjalan kaki ke kampus President University."
      },
      {
        question: "Apakah sudah termasuk WiFi, air, dan listrik?",
        answer: "Harga Rp 1.300.000/bulan sudah include Free WiFi dan air bersih, serta akses kulkas & kompor bersama. Untuk listrik menggunakan sistem token isi masing-masing per kamar."
      },
      {
        question: "Apakah masih ada kamar kosong?",
        answer: "Menurut info terbaru, saat ini tersedia 1 kamar kosong. Silakan langsung hubungi PIC via WhatsApp di formulir bawah agar bisa segera survei atau amankan kamar."
      }
    ]
  },

  {
    id: "kos-bang-jun",
    name: "Kos Bang Jun",
    shortCode: "BJ",
    slug: "kos-bang-jun-president-university",
    verified: true,
    kosCategory: "Bebas (Cowo/Cewe) • Boleh Berdua",
    shortBadge: "1.2jt • Boleh Berdua",
    partnerStatus: "Official Partner #4 • Kontrakan Petak Luas",
    badgeText: "Mitra Resmi • Ruangan Luas & Boleh Berdua",
    hasDurationDiscounts: false,
    calculatorSummaryText: "Free WiFi • Ruangan Luas Model Kontrakan Petak • Boleh Berdua",
    bookingSubtitleHint: "⚡ Bisa disewa sendiri maupun berdua (cowo/cewe bebas). Chat PIC untuk cek unit kosong.",
    tagline: "Kos Luas Model Kontrakan Petak Dekat Kampus — Cowo/Cewe Bebas & Boleh Berdua (Rp 1,2 Jt/Bln)",
    description: "Kos Bang Jun menawarkan ruangan yang cukup luas bergaya kontrakan petak bersekat — sangat leluasa baik untuk ditinggali sendiri maupun berdua. Dengan harga ramah mahasiswa Rp 1.200.000/bulan, setiap unit sudah dilengkapi kasur, lemari 2 pintu bercermin, AC, meja, kursi, kamar mandi dalam, dan Free WiFi.",
    address: "Kawasan Sekitar Kampus President University, Jababeka, Cikarang Utara",
    area: "Sekitar Kampus PU / Cikarang Utara",
    mapsUrl: "https://maps.google.com/?q=President+University+Cikarang",
    distanceToCampus: {
      distanceKm: "Area Kampus PU",
      walking: "Akses mudah sekitar kampus",
      motorbike: "± 5 Menit ke Kampus PU",
      car: "± 6 - 7 Menit ke Kampus PU",
      nearestLandmarks: [
        "Kampus Utama President University (PU)",
        "Area Kuliner & Kebutuhan Mahasiswa Cikarang"
      ]
    },
    contactPerson: {
      picName: "Tim Kos Connect & Pengelola Kos Bang Jun",
      role: "Person in Charge (PIC) Kos Bang Jun",
      whatsappNumber: "6281288899900",
      displayPhone: "+62 812-8889-9900",
      operatingHours: "Setiap Hari (08.00 - 20.00 WIB)",
      instagramAccount: "@kost.connect"
    },
    promoInfo: {
      title: "Hemat & Lega Model Kontrakan Petak (Rp 1,2 Jt/Bln)",
      badge: "Boleh Berdua • Free WiFi",
      discountText: "Cowo atau cewe bebas & boleh ditempati berdua! Ruangan cukup luas dengan AC, kamar mandi dalam & Free WiFi",
      expiryDate: "Tarif Rp 1.200.000 / Bulan"
    },
    gallery: [
      {
        url: "/assets/rooms/bang-jun/foto-4.jpg",
        title: "Area Tidur, Kasur & Lemari Bercermin",
        category: "kamar"
      },
      {
        url: "/assets/rooms/bang-jun/foto-2.jpg",
        title: "Ruangan Luas Model Kontrakan Petak & AC",
        category: "kamar"
      },
      {
        url: "/assets/rooms/bang-jun/foto-3.jpg",
        title: "Area Depan dengan Meja & Kursi Kayu",
        category: "kamar"
      },
      {
        url: "/assets/rooms/bang-jun/foto-1.jpg",
        title: "Kamar Mandi Dalam Pribadi",
        category: "kamar"
      }
    ],
    roomTypes: [
      {
        id: "bang-jun-petak",
        name: "Unit Kontrakan Petak Luas (AC & KM Dalam)",
        shortName: "Kontrakan Petak",
        tagline: "Ruangan cukup luas seperti kontrakan petak, cocok untuk cowo/cewe bebas & boleh berdua dengan fasilitas lengkap",
        badge: "Boleh Berdua",
        priceMonthly: 1200000,
        depositLabel: "Info Deposit & Listrik via WA",
        includedPillText: "Free WiFi • Boleh Berdua",
        availabilityLabel: "Tanya Ketersediaan",
        size: "Ruangan Luas (Model Petak)",
        bedType: "Kasur Nyaman • Boleh Berdua",
        specPills: [
          { label: "Konsep Ruang", value: "Luas (Kontrakan Petak)" },
          { label: "Kapasitas", value: "Boleh Berdua (Bebas)" },
          { label: "Koneksi & AC", value: "AC + Free WiFi" }
        ],
        ac: true,
        bathroomInside: true,
        images: [
          "/assets/rooms/bang-jun/foto-4.jpg",
          "/assets/rooms/bang-jun/foto-2.jpg",
          "/assets/rooms/bang-jun/foto-3.jpg",
          "/assets/rooms/bang-jun/foto-1.jpg"
        ],
        photoDetails: [
          {
            url: "/assets/rooms/bang-jun/foto-4.jpg",
            title: "Area Tidur & Lemari Pakaian Bercermin",
            desc: "Kasur nyaman dan lemari 2 pintu bermotif marmer lengkap dengan cermin di bagian pintu",
            thumbLabel: "Kamar"
          },
          {
            url: "/assets/rooms/bang-jun/foto-2.jpg",
            title: "Ruangan Bersekat Luas Model Kontrakan Petak",
            desc: "Ruang tengah lega bersekat seperti kontrakan petak dilengkapi AC dingin & akses pintu langsung ke luar",
            thumbLabel: "Ruang Luas"
          },
          {
            url: "/assets/rooms/bang-jun/foto-3.jpg",
            title: "Area Meja Belajar, Kursi & Meja Tamu Kayu",
            desc: "Area depan luas dilengkapi meja kerja kayu, kursi kayu, serta meja tambahan untuk belajar/santai",
            thumbLabel: "Meja & Kursi"
          },
          {
            url: "/assets/rooms/bang-jun/foto-1.jpg",
            title: "Kamar Mandi Dalam Pribadi",
            desc: "Kamar mandi pribadi di dalam unit dengan hand shower dan kloset jongkok bersih",
            thumbLabel: "K. Mandi"
          }
        ],
        keyFeatures: [
          "Harga Paling Ekonomis: Rp 1.200.000 / Bulan",
          "Cowo atau Cewe Bebas & Boleh Ditempati Berdua",
          "Tempat Cukup Luas Seperti Kontrakan Petak (Bersekat)",
          "AC Dingin + Remote Terpasang",
          "Free WiFi Tanpa Biaya Tambahan",
          "Kamar Mandi Dalam Pribadi (Hand Shower & Kloset Jongkok)",
          "Sudah Tersedia Kasur, Lemari Bercermin, Meja & Kursi"
        ],
        roomFacilities: [
          "Ruangan Cukup Luas Model Kontrakan Petak (Area Depan + Area Tidur)",
          "Boleh Untuk Cowo maupun Cewe & Diizinkan Tinggal Berdua",
          "Pendingin Ruangan (AC Split)",
          "Free Akses WiFi",
          "Kasur Empuk Siap Pakai",
          "Lemari Pakaian 2 Pintu Lengkap dengan Cermin",
          "Meja Belajar/Kerja Kayu, Kursi & Meja Tambahan",
          "Kamar Mandi Dalam Pribadi (Hand Shower & Kloset Jongkok)"
        ]
      }
    ],
    facilities: [
      {
        category: "Fasilitas Unit Kontrakan Petak",
        icon: "Bed",
        items: [
          { name: "Ruangan Luas Model Kontrakan Petak", desc: "Tata ruang lega bersekat antara area depan/belajar dengan area istirahat tidur.", icon: "Sparkles" },
          { name: "AC, Kasur & Lemari Bercermin", desc: "Unit siap huni lengkap dengan AC dingin, kasur, lemari pakaian 2 pintu, meja & kursi.", icon: "Wind" },
          { name: "Kamar Mandi Dalam Pribadi", desc: "Setiap unit petak memiliki kamar mandi sendiri lengkap dengan hand shower.", icon: "Bath" },
          { name: "Free WiFi Termasuk Sewa", desc: "Sudah termasuk fasilitas WiFi untuk menunjang perkuliahan & aktivitas harian.", icon: "Wifi" }
        ]
      },
      {
        category: "Fleksibilitas & Kebijakan Hunian",
        icon: "ShieldCheck",
        items: [
          { name: "Boleh Berdua (Sharing / Teman)", desc: "Unit dapat ditempati berdua sehingga biaya sewa Rp 1.200.000/bulan terasa jauh lebih hemat.", icon: "Users" },
          { name: "Cowo / Cewe Bebas", desc: "Terbuka untuk penghuni putra maupun putri (fleksibel).", icon: "CheckCircle2" },
          { name: "Harga Terjangkau Rp 1,2 Jt/Bln", desc: "Salah satu opsi hunian ber-AC dan ber-WiFi paling ekonomis di sekitar kampus PU.", icon: "BadgePercent" },
          { name: "Akses Pintu Langsung", desc: "Model kontrakan petak memberikan akses keluar-masuk yang praktis ke area depan.", icon: "KeyRound" }
        ]
      }
    ],
    importantNote: {
      title: "Ringkasan Info Kos Bang Jun",
      description: "Kos Bang Jun cocok bagi mahasiswa yang membutuhkan ruang lebih lega seperti kontrakan petak dengan biaya terjangkau (Rp 1.200.000/bulan). Fleksibel untuk cowo/cewe dan diperbolehkan untuk berdua, lengkap dengan kasur, lemari, AC, meja, kursi, kamar mandi dalam, dan Free WiFi."
    },
    rules: [
      {
        title: "Cowo / Cewe Bebas & Boleh Berdua",
        desc: "Diperbolehkan untuk penghuni putra atau putri dan boleh diisi berdua dalam satu unit.",
        icon: "Users"
      },
      {
        title: "Jaga Kebersihan Unit Petak & Area Depan",
        desc: "Penghuni menjaga kebersihan ruang dalam, kamar mandi pribadi, dan teras depan unit.",
        icon: "Trash2"
      },
      {
        title: "Ketenangan Lingkungan",
        desc: "Tetap saling menjaga ketertiban dan ketenangan antar tetangga petak terutama di malam hari.",
        icon: "VolumeX"
      },
      {
        title: "Keamanan Bersama",
        desc: "Kunci pintu unit dengan baik saat bepergian dan patuhi norma lingkungan setempat.",
        icon: "ShieldAlert"
      }
    ],
    faqs: [
      {
        question: "Apakah Kos Bang Jun benar-benar boleh berdua dan cowo/cewe bebas?",
        answer: "Ya! Kos Bang Jun fleksibel untuk cowo atau cewe bebas serta boleh ditempati berdua, dan ruangannya memang cukup luas seperti kontrakan petak."
      },
      {
        question: "Apa saja fasilitas yang sudah ada di dalam unitnya?",
        answer: "Sudah lengkap dengan kasur, lemari 2 pintu bercermin, AC, meja, kursi, kamar mandi dalam, dan Free WiFi dengan harga Rp 1.200.000/bulan."
      },
      {
        question: "Bagaimana sistem pembayaran listrik, air, atau detail alamat pastinya?",
        answer: "Untuk detail biaya listrik/air serta share-location persis Kos Bang Jun dan jadwal survei langsung, silakan hubungi PIC melalui formulir WhatsApp di bagian bawah halaman."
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
