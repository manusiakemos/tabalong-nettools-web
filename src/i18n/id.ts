/** Where a legal page may link to; the URLs live in site.ts. */
export type LegalLinkKey = 'cloudflare' | 'webRepo' | 'issues' | 'appRepo' | 'license';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list: string[];
  links: { label: string; key: LegalLinkKey }[];
}

export interface LegalDoc {
  title: string;
  intro: string;
  /** "Last updated", followed by the date from LEGAL_UPDATED in site.ts */
  updated: string;
  sections: LegalSection[];
}

export type ToolKey =
  | 'ping'
  | 'traceroute'
  | 'dns'
  | 'portscan'
  | 'whois'
  | 'telnet'
  | 'ssh'
  | 'lanscan'
  | 'httpbench'
  | 'speedtest'
  | 'wifi';

interface ToolItem {
  key: ToolKey;
  name: string;
  desc: string;
  /** Availability note shown next to the name; empty when the tool runs everywhere. */
  note: string;
}

interface Tools {
  title: string;
  intro: string;
  items: ToolItem[];
}

/** Screenshot shown with a feature; the image files are listed in HomePage.astro. */
type FeatureImage = 'ping' | 'portscan' | 'compact';

interface Feature {
  title: string;
  body: string;
  points: string[];
  image: FeatureImage;
  alt: string;
  caption: string;
}

interface Features {
  title: string;
  items: Feature[];
}

interface PrivacyFact {
  term: string;
  detail: string;
  /** Link that replaces {link} in the detail. */
  link?: { key: LegalLinkKey; label: string };
}

interface Privacy {
  title: string;
  intro: string;
  facts: PrivacyFact[];
  link: string;
}

interface FaqItem {
  q: string;
  a: string;
}

interface Faq {
  title: string;
  items: FaqItem[];
  /** Sentence with {terms} where the link to the terms page goes. */
  terms: string;
}

/**
 * Indonesian is the source dictionary. `en.ts` must match this shape exactly
 * (its type is `typeof id`), so adding a string here forces a translation.
 *
 * Tool names and descriptions are copied from the app's own i18n
 * (net-tools/app/src/i18n/id.ts) so the website and the app say the same thing.
 */
const tools: Tools = {
  title: 'Sebelas alat dalam satu aplikasi',
  intro:
    'Pilih alatnya, isi targetnya, lalu mulai. Hasil muncul bertahap selagi tugas berjalan dan bisa dihentikan kapan saja. Setiap tugas tersimpan di Riwayat Tugas.',
  items: [
    {
      key: 'ping',
      name: 'Ping',
      desc: 'Cek apakah host menjawab dan berapa latensinya',
      note: '',
    },
    { key: 'traceroute', name: 'Trace Route', desc: 'Lihat jalur hop menuju host', note: '' },
    {
      key: 'dns',
      name: 'DNS Lookup',
      desc: 'Cari record A, AAAA, MX, TXT, dan lainnya',
      note: '',
    },
    { key: 'portscan', name: 'Port Scan', desc: 'Periksa port TCP yang terbuka', note: '' },
    { key: 'whois', name: 'Whois', desc: 'Data pendaftaran domain dan IP', note: '' },
    { key: 'telnet', name: 'Telnet', desc: 'Terminal TCP interaktif', note: '' },
    { key: 'ssh', name: 'SSH', desc: 'Terminal aman dan berkas lewat SFTP', note: '' },
    { key: 'lanscan', name: 'LAN Scan', desc: 'Temukan perangkat di jaringan lokal', note: '' },
    {
      key: 'httpbench',
      name: 'HTTP Benchmark',
      desc: 'Uji beban server web milik Anda',
      note: 'Hanya di desktop',
    },
    {
      key: 'speedtest',
      name: 'Speed Test',
      desc: 'Ukur ping, download, dan upload ke server Anda',
      note: '',
    },
    {
      key: 'wifi',
      name: 'Wi-Fi Analyzer',
      desc: 'Lihat jaringan yang saling tumpang tindih dan saluran yang lega',
      note: 'macOS, Windows, dan Android',
    },
  ],
};

const features: Features = {
  title: 'Beginilah tampilannya',
  items: [
    {
      title: 'Ukur latensi dan lacak jalurnya',
      body: 'Ping mengirim paket ke host atau alamat IP dan mencatat latensi setiap paket. Trace Route menaikkan TTL selangkah demi selangkah untuk memperlihatkan setiap hop menuju tujuan, lengkap dengan nama host dan latensinya.',
      points: [
        'Latensi minimum, rata-rata, dan maksimum, ditambah jitter dan persentase paket yang hilang',
        'Jika ICMP tidak tersedia atau diblokir, Ping beralih ke TCP ping',
        'Hop yang tidak menjawab ditandai, jadi pelacakan tidak macet',
      ],
      image: 'ping',
      alt: 'Hasil Ping di Tabalong NetTools: ringkasan latensi dan tabel sepuluh paket yang semuanya dijawab.',
      caption: 'Ping ke tabalongkab.go.id: sepuluh paket terkirim, sepuluh dijawab.',
    },
    {
      title: 'Cari port yang terbuka',
      body: 'Port Scan memeriksa port TCP satu per satu, per rentang, atau lewat preset web, mail, database, dan remote access. Telnet membuka koneksi TCP interaktif untuk memeriksa perangkat jaringan atau layanan mentah. SSH membuka terminal terenkripsi ke server, dan lewat koneksi yang sama Anda bisa mengelola berkas dengan SFTP.',
      points: [
        'Status terbuka, tertutup, atau tersaring untuk setiap port',
        'Deteksi layanan umum dan banner grabbing',
        'Progres dan estimasi sisa waktu, bisa dihentikan',
      ],
      image: 'portscan',
      alt: 'Layar Port Scan di Tabalong NetTools: pilihan preset, kolom port kustom, dan ringkasan dua port yang terbuka.',
      caption: 'Port Scan ke tabalongkab.go.id pada port 80 dan 443: keduanya terbuka.',
    },
    {
      title: 'Satu aplikasi untuk ponsel dan laptop',
      body: 'Di layar lebar, alat tersusun di bilah samping dan hasil tampil di sebelahnya. Di layar sempit, daftar alat berubah menjadi tampilan ringkas dengan tombol yang cukup besar untuk disentuh jari.',
      points: [
        'Tema terang dan gelap mengikuti sistem',
        'Bahasa Indonesia dan Inggris',
        'Riwayat dan daftar server tetap bisa dibuka tanpa koneksi',
      ],
      image: 'compact',
      alt: 'Tampilan ringkas Tabalong NetTools untuk layar sempit: logo, tagline, dan daftar alat.',
      caption: 'Tampilan ringkas yang dipakai di layar sempit.',
    },
  ],
};

const privacy: Privacy = {
  title: 'Hasil pemeriksaan Anda tinggal di perangkat Anda',
  intro:
    'Tabalong NetTools tidak punya akun, backend, maupun telemetri. Riwayat tugas, daftar server, dan pengaturan disimpan di perangkat Anda.',
  facts: [
    {
      term: 'Tanpa akun',
      detail: 'Tidak perlu login, dan aplikasi tidak mengumpulkan data pengguna.',
    },
    {
      term: 'Tanpa telemetri',
      detail:
        'Aplikasi tidak memuat analitik atau pelacak. Riwayat tugas dan daftar server tidak pernah dikirim ke mana pun.',
    },
    {
      term: 'Bendera negara IP',
      detail:
        'Alamat IP publik pada hasil dikirim ke api.country.is untuk menampilkan bendera. IP lokal tidak pernah dikirim, dan fitur ini bisa dimatikan.',
    },
    {
      term: 'Kredensial SSH di keychain',
      detail:
        'Kata sandi dan kunci privat SSH yang Anda simpan masuk ke keychain sistem, tidak pernah ke database aplikasi. Keluaran terminal SSH tidak disimpan di riwayat.',
    },
    {
      term: 'Izin lokasi hanya untuk Wi-Fi',
      detail:
        'Android, macOS, dan Windows memperlakukan daftar Wi-Fi sebagai data lokasi, jadi Wi-Fi Analyzer memerlukan izin Lokasi untuk memindai. Lokasi Anda tidak pernah dibaca, disimpan, atau dikirim.',
    },
    {
      term: 'Kode sumber terbuka',
      detail: 'Lisensi MIT. Seluruh kode bisa diperiksa dan diaudit di {link}.',
      link: { key: 'appRepo', label: 'GitHub' },
    },
  ],
  link: 'Baca kebijakan privasi',
};

const faq: Faq = {
  title: 'Pertanyaan umum',
  items: [
    {
      q: 'Kenapa hasil Ping saya memakai TCP?',
      a: 'Ping memakai ICMP bila sistem operasi mengizinkannya. Kalau ICMP tidak tersedia atau diblokir, Ping otomatis beralih ke TCP ping.',
    },
    {
      q: 'Kenapa alamat MAC tidak muncul di iPhone atau Android?',
      a: 'Alamat MAC hanya bisa dibaca dari tabel ARP di desktop. Di iOS dan Android, LAN Scan tetap menemukan perangkat lewat ping sweep, probe TCP, dan mDNS, tetapi tanpa alamat MAC.',
    },
    {
      q: 'Kenapa LAN Scan di iPhone tidak menampilkan nama perangkat?',
      a: 'Pencarian mDNS di iOS memerlukan izin jaringan multicast dari Apple. Tanpa izin itu, LAN Scan tetap berjalan tetapi tanpa nama dari mDNS.',
    },
    {
      q: 'Server Speed Test mana yang dipakai?',
      a: 'Server Anda sendiri. Aplikasi tidak punya server uji bawaan, jadi tambahkan dulu server LibreSpeed, server web dengan URL download dan upload, atau server iperf3 (iperf3 -s, port 5201). Di data seluler, pasang batas data agar satu uji tidak menghabiskan kuota.',
    },
    {
      q: 'Kenapa Wi-Fi Analyzer meminta izin lokasi?',
      a: 'Android, macOS, dan Windows memperlakukan daftar jaringan Wi-Fi di sekitar sebagai data lokasi, jadi tanpa izin Lokasi sistem tidak memberikan daftar itu (macOS hanya menyembunyikan nama jaringan). Izin itu hanya membuka daftar Wi-Fi: lokasi Anda tidak dibaca, disimpan, atau dikirim.',
    },
    {
      q: 'Kenapa Wi-Fi Analyzer tidak ada di iPhone dan iPad?',
      a: 'iOS tidak menyediakan API publik untuk memindai jaringan Wi-Fi di sekitar, jadi Wi-Fi Analyzer hanya ada di macOS, Windows, dan Android.',
    },
    {
      q: 'Apakah ada versi web?',
      a: 'Tidak. Peramban tidak bisa mengirim paket ICMP atau membuka koneksi TCP mentah, jadi alat-alat ini berjalan sebagai aplikasi asli di perangkat Anda.',
    },
    {
      q: 'Apakah aplikasi ini gratis?',
      a: 'Ya. Semua fitur terbuka untuk semua orang, tanpa akun, tanpa versi Pro, dan tanpa pembelian dalam aplikasi.',
    },
    {
      q: 'Boleh dipakai untuk memindai jaringan siapa saja?',
      a: 'Tidak. Port Scan, LAN Scan, HTTP Benchmark, dan Speed Test hanya boleh dipakai pada jaringan dan server milik Anda sendiri, atau yang pemiliknya sudah memberi izin. Memindai jaringan pihak lain tanpa izin bisa melanggar hukum.',
    },
  ],
  terms: 'Aturan pemakaian yang lengkap ada di halaman {terms}.',
};

const id = {
  meta: {
    siteName: 'Tabalong NetTools',
    title: 'Tabalong NetTools: alat diagnostik jaringan',
    description:
      'Ping, Trace Route, DNS Lookup, Port Scan, Whois, Telnet, SSH, LAN Scan, HTTP Benchmark, Speed Test, dan Wi-Fi Analyzer dalam satu aplikasi untuk macOS, Windows, iOS, dan Android. Gratis, tanpa akun, hasil tersimpan di perangkat Anda.',
  },

  nav: {
    skip: 'Lewati ke konten',
    label: 'Navigasi utama',
    tools: 'Alat',
    download: 'Unduh',
    privacy: 'Privasi',
    menu: 'Menu',
  },

  theme: {
    label: 'Tema tampilan',
    toDark: 'Ganti ke tema gelap',
    toLight: 'Ganti ke tema terang',
  },

  hero: {
    title: 'Alat jaringan, tersimpan di perangkat Anda',
    lead: 'Ping, Trace Route, DNS Lookup, Port Scan, Whois, Telnet, SSH, LAN Scan, HTTP Benchmark, Speed Test, dan Wi-Fi Analyzer dalam satu aplikasi. Gratis, tanpa akun, untuk macOS, Windows, iOS, dan Android.',
    primary: 'Unduh untuk desktop',
    secondary: 'Lihat alat-alatnya',
    platforms:
      'Unduhan desktop untuk macOS 11 atau lebih baru dan Windows versi 64-bit. Untuk iPhone, iPad, dan Android, pasang dari App Store dan Google Play.',
    motionPause: 'Jeda animasi',
    motionPlay: 'Putar animasi',
    screenshotCaption: 'Beranda Tabalong NetTools di macOS: tagline dan delapan kartu alat.',
    screenshotAlt:
      'Beranda aplikasi dengan tagline “Alat jaringan, tersimpan di perangkat Anda” dan kartu untuk Ping, Trace Route, DNS Lookup, Port Scan, Whois, Telnet, LAN Scan, serta HTTP Benchmark.',
  },

  tools,
  features,
  privacy,
  faq,
  footer: {
    navLabel: 'Tautan situs',
    byline:
      'Dikembangkan oleh Diskominfo Kabupaten Tabalong. Kode sumber terbuka dengan lisensi MIT.',
    source: 'Kode sumber',
    license: 'Lisensi MIT',
    terms: 'Ketentuan',
  },

  download: {
    title: 'Unduh Tabalong NetTools',
    intro:
      'Installer desktop dibagikan lewat GitHub Releases. Aplikasi desktop memeriksa pembaruan otomatis dari sana. Versi iPhone, iPad, dan Android ada di App Store dan Google Play.',
    latest: 'Versi terbaru',
    published: 'Dirilis',
    notes: 'Catatan rilis',
    none: {
      title: 'Rilis pertama belum terbit',
      body: 'Halaman ini diperbarui otomatis begitu installer dirilis di GitHub.',
    },
    watch: 'Pantau rilis di GitHub',
    forYourDevice: 'Untuk perangkat Anda',
    get: 'Unduh',
    getOn: 'Unduh di {store}',
    unavailable: 'Belum tersedia',
    comingSoon: 'Segera hadir di {store}',
    checksum: 'SHA-256',
    checksumHelp:
      'Bandingkan nilai SHA-256 berkas yang Anda unduh dengan nilai di sini. Di macOS dan Linux jalankan shasum -a 256, di Windows jalankan Get-FileHash.',
    platforms: {
      macos: {
        name: 'macOS',
        requirement: 'macOS 11 atau lebih baru',
        arm: 'Apple silicon',
        intel: 'Intel',
        kind: 'Disk image (.dmg)',
        brew: 'Atau pasang lewat Homebrew:',
      },
      windows: {
        name: 'Windows',
        requirement: 'Windows 64-bit',
        setup: 'Installer',
        msi: 'Pemasangan alternatif',
        kindExe: 'Installer (.exe)',
        kindMsi: 'Paket (.msi)',
      },
      ios: { name: 'iPhone dan iPad', requirement: 'iOS 15 atau lebih baru', store: 'App Store' },
      android: {
        name: 'Android',
        requirement: 'Android 7.0 atau lebih baru',
        store: 'Google Play',
      },
    },
    install: {
      title: 'Catatan pemasangan',
      intro:
        'Installer yang belum ditandatangani memicu peringatan dari sistem operasi. Peringatan ini tidak muncul pada rilis yang sudah ditandatangani.',
      macos: {
        title: 'macOS: “Tabalong NetTools” tidak dapat dibuka',
        body: 'Buka System Settings, lalu Privacy & Security. Di bagian Security pilih Open Anyway, lalu buka aplikasinya sekali lagi.',
      },
      windows: {
        title: 'Windows: SmartScreen memblokir aplikasi',
        body: 'Pada jendela peringatan pilih More info, lalu Run anyway.',
      },
    },
    allReleases: 'Semua rilis',
    source: 'Kode sumber (lisensi MIT)',
  },

  privacyPolicy: {
    title: 'Kebijakan privasi',
    intro:
      'Kebijakan ini menjelaskan data apa yang disimpan oleh aplikasi Tabalong NetTools dan permintaan apa yang dikirimnya ke internet.',
    updated: 'Terakhir diperbarui',
    sections: [
      {
        heading: 'Ringkasan',
        paragraphs: [
          'Tabalong NetTools adalah aplikasi diagnostik jaringan yang dikembangkan oleh Diskominfo Kabupaten Tabalong. Aplikasi ini tidak memerlukan akun dan tidak memiliki server backend.',
          'Semua data yang Anda buat di dalam aplikasi disimpan di perangkat Anda. Aplikasi tidak memakai telemetri atau analitik.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'Data yang disimpan di perangkat',
        paragraphs: [
          'Aplikasi menyimpan riwayat tugas beserta hasilnya, daftar server, daftar server Speed Test, dan pengaturan di basis data lokal pada folder data aplikasi.',
          'Kata sandi dan kunci privat SSH yang Anda simpan masuk ke keychain sistem operasi: Keychain di macOS dan iOS, Credential Manager di Windows, dan penyimpanan berbasis Keystore di Android. Rahasia ini tidak pernah masuk ke basis data aplikasi, riwayat tugas, atau berkas ekspor. Basis data hanya mencatat nama kredensial, nama pengguna, dan sidik jari kunci host SSH yang sudah Anda kenali.',
          'Selain rahasia di keychain, penyimpanan lokal di versi ini tidak dienkripsi oleh aplikasi. Perlindungannya mengikuti enkripsi bawaan sistem operasi pada perangkat Anda.',
        ],
        list: [
          'Keluaran terminal SSH tidak disimpan di riwayat tugas, karena bisa memuat token atau isi berkas rahasia.',
          'Hasil scan Wi-Fi Analyzer (nama jaringan, BSSID, saluran, dan kuat sinyal) hanya ditampilkan di perangkat dan disimpan di riwayat tugas lokal. Untuk pemantauan terus-menerus, riwayat hanya menyimpan putaran terakhir.',
          'Riwayat Speed Test menyimpan URL dan host server tanpa nama pengguna dan kata sandi yang mungkin tertulis di URL.',
          'Kredensial SSH yang Anda hapus ikut terhapus dari keychain.',
          'Tugas dan server yang Anda hapus dari dalam aplikasi ikut terhapus dari penyimpanan.',
          'Lama riwayat tugas disimpan dapat diatur di Pengaturan.',
        ],
        links: [],
      },
      {
        heading: 'Izin Lokasi untuk Wi-Fi Analyzer',
        paragraphs: [
          'Android, macOS, dan Windows memperlakukan daftar jaringan Wi-Fi di sekitar sebagai data lokasi. Karena itu Wi-Fi Analyzer memerlukan izin Lokasi untuk memindai.',
          'Aplikasi tidak pernah membaca, menyimpan, atau mengirim lokasi perangkat Anda. Izin itu hanya membuka daftar Wi-Fi, dan hasil scan tidak keluar dari perangkat. Yang diperlukan tiap sistem:',
        ],
        list: [
          'Android: izin lokasi presisi dan Lokasi yang aktif. Izin diminta saat Anda pertama kali memulai scan, bukan saat aplikasi dibuka, dan hanya dipakai selagi aplikasi terbuka.',
          'macOS: izin Lokasi diminta saat scan pertama. Tanpa izin itu sistem menyembunyikan nama jaringan dan BSSID, tetapi analisis saluran tetap berjalan.',
          'Windows 11 versi 24H2 atau lebih baru: Location services dan “Let desktop apps access your location” harus aktif.',
          'iPhone dan iPad: Wi-Fi Analyzer tidak tersedia, karena iOS tidak menyediakan API publik untuk memindai Wi-Fi.',
        ],
        links: [],
      },
      {
        heading: 'Permintaan yang dikirim ke internet',
        paragraphs: [
          'Aplikasi mengirim permintaan ke internet ketika Anda menjalankan sebuah alat. Tergantung alatnya, permintaan ditujukan ke host yang Anda periksa, ke resolver DNS yang Anda pilih, dan ke server whois yang berwenang atas domain atau alamat IP tersebut.',
          'Speed Test hanya menghubungi server yang Anda tambahkan sendiri. Aplikasi tidak punya server uji bawaan, sehingga uji kecepatan tidak mengirim data ke pihak lain.',
          'Di luar itu ada dua permintaan lain, dan keduanya bersifat opsional:',
        ],
        list: [
          'Bendera negara IP: alamat IP publik pada hasil dikirim ke api.country.is untuk menampilkan bendera negara. Alamat IP privat, loopback, link-local, CGNAT, dan multicast tidak pernah dikirim. Fitur ini bisa dimatikan di Pengaturan.',
          'Pemeriksaan pembaruan di desktop: aplikasi memeriksa versi baru di halaman rilis GitHub. Permintaan ini tidak membawa data Anda dan bisa dimatikan di bagian Tentang.',
        ],
        links: [],
      },
      {
        heading: 'Situs web ini',
        paragraphs: [
          'Situs ini sendiri tidak memasang cookie dan tidak memuat skrip analitik atau pelacak. Tema tampilan yang Anda pilih disimpan di penyimpanan lokal peramban Anda.',
          'Situs ini dihosting di Cloudflare. Setiap permintaan ke situs ini melewati jaringan Cloudflare, yang dapat memasang cookie keamanan sendiri dan memproses data permintaan sesuai kebijakan privasinya.',
        ],
        list: [],
        links: [{ label: 'Kebijakan privasi Cloudflare', key: 'cloudflare' }],
      },
      {
        heading: 'Perubahan kebijakan',
        paragraphs: [
          'Perubahan pada kebijakan ini dipublikasikan lewat repositori kode situs ini. Tanggal di atas halaman ini menunjukkan kali terakhir kebijakan diperbarui.',
        ],
        list: [],
        links: [{ label: 'Repositori kode situs ini', key: 'webRepo' }],
      },
      {
        heading: 'Kontak',
        paragraphs: [
          'Pertanyaan mengenai kebijakan ini dapat disampaikan lewat GitHub Issues repositori aplikasi.',
        ],
        list: [],
        links: [{ label: 'Buka GitHub Issues', key: 'issues' }],
      },
    ],
  } satisfies LegalDoc,

  terms: {
    title: 'Ketentuan penggunaan',
    intro: 'Ketentuan ini berlaku untuk siapa saja yang memasang atau memakai Tabalong NetTools.',
    updated: 'Terakhir diperbarui',
    sections: [
      {
        heading: 'Penerimaan',
        paragraphs: [
          'Dengan memasang atau memakai aplikasi ini, Anda menyetujui ketentuan berikut. Saat pertama kali dibuka, aplikasi menampilkan ringkasan ketentuan penggunaan dan meminta persetujuan Anda.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'Penggunaan yang sah',
        paragraphs: [
          'Tabalong NetTools disediakan sebagai alat diagnostik jaringan untuk keperluan yang sah.',
          'Alat berikut hanya boleh dipakai pada jaringan dan server milik Anda sendiri, atau yang pemiliknya sudah memberi izin:',
        ],
        list: ['Port Scan', 'LAN Scan', 'HTTP Benchmark', 'Speed Test'],
        links: [],
      },
      {
        heading: 'Tanggung jawab pengguna',
        paragraphs: [
          'Memindai jaringan atau menguji beban server milik pihak lain tanpa izin dapat melanggar hukum di Indonesia. Anda bertanggung jawab atas penggunaan aplikasi ini.',
          'Untuk mencegah penyalahgunaan, aplikasi membatasi HTTP Benchmark sampai 64 koneksi dan 30 detik per uji, menyediakannya hanya di desktop, dan meminta konfirmasi kepemilikan server setiap kali dijalankan. Speed Test dibatasi 16 koneksi dan 30 detik per arah, dengan satu uji sekaligus. Port Scan dan LAN Scan memakai batas konkurensi bawaan.',
          'Speed Test bisa memakai banyak data. Biaya data seluler menjadi tanggung jawab Anda; pasang batas data di layar Speed Test bila perlu.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'Telnet tidak terenkripsi',
        paragraphs: [
          'Koneksi Telnet tidak dienkripsi. Data yang dikirim lewat Telnet, termasuk nama pengguna dan kata sandi, dapat terbaca di jaringan. Jangan mengirim kredensial melalui jaringan yang tidak Anda percayai.',
          'Untuk masuk ke server, pakai SSH. Koneksinya terenkripsi, dan kunci host server diperiksa setiap kali tersambung.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'Tanpa jaminan',
        paragraphs: [
          'Aplikasi disediakan apa adanya, tanpa jaminan dalam bentuk apa pun, sesuai lisensi MIT. Diskominfo Kabupaten Tabalong tidak bertanggung jawab atas kerugian yang timbul dari penggunaan aplikasi ini.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'Lisensi dan kode sumber',
        paragraphs: [
          'Kode sumber aplikasi dilisensikan di bawah lisensi MIT dan terbuka untuk umum di GitHub.',
        ],
        list: [],
        links: [
          { label: 'Kode sumber aplikasi', key: 'appRepo' },
          { label: 'Lisensi MIT', key: 'license' },
        ],
      },
      {
        heading: 'Perubahan ketentuan',
        paragraphs: [
          'Ketentuan ini dapat berubah. Versi terbaru selalu tersedia di halaman ini, dan tanggal di atas halaman ini menunjukkan kali terakhir diperbarui.',
        ],
        list: [],
        links: [],
      },
      {
        heading: 'Kontak',
        paragraphs: [
          'Pertanyaan mengenai ketentuan ini dapat disampaikan lewat GitHub Issues repositori aplikasi.',
        ],
        list: [],
        links: [{ label: 'Buka GitHub Issues', key: 'issues' }],
      },
    ],
  } satisfies LegalDoc,

  notFound: {
    title: 'Halaman tidak ditemukan',
    body: 'Alamat yang Anda buka tidak ada.',
    home: 'Ke beranda',
    download: 'Ke halaman unduh',
  },
};

export default id;
