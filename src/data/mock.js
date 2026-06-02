// Mock data untuk prototype Sandukasi.
// Semua konten bersifat contoh untuk mendemonstrasikan alur aplikasi.

export const categories = [
  { id: 'teknologi', label: 'Teknologi', color: '#0ea5e9' },
  { id: 'sains', label: 'Sains', color: '#0d9488' },
  { id: 'bahasa', label: 'Bahasa', color: '#7c3aed' },
  { id: 'bisnis', label: 'Bisnis & Wirausaha', color: '#ea580c' },
  { id: 'seni', label: 'Seni & Desain', color: '#db2777' },
  { id: 'kesehatan', label: 'Kesehatan', color: '#16a34a' },
  { id: 'sosial', label: 'Sosial & Humaniora', color: '#ca8a04' },
]

export const author = {
  name: 'Ihsan Ramadhan',
  handle: '@ihsan',
  avatar: 'IR',
  bio: 'Mahasiswa & kontributor Sandukasi. Senang berbagi catatan belajar tentang teknologi dan sains.',
  joined: 'Bergabung Maret 2025',
}

const contributors = [
  { name: 'Ihsan Ramadhan', avatar: 'IR', color: '#0ea5e9' },
  { name: 'Larasati Putri', avatar: 'LP', color: '#7c3aed' },
  { name: 'Bayu Nugraha', avatar: 'BN', color: '#0d9488' },
  { name: 'Sekar Ayu', avatar: 'SA', color: '#db2777' },
  { name: 'Fajar Maulana', avatar: 'FM', color: '#ea580c' },
]

export const materials = [
  {
    id: 'dasar-pemrograman',
    title: 'Dasar-Dasar Pemrograman untuk Pemula',
    category: 'teknologi',
    author: contributors[0],
    level: 'Pemula',
    duration: '25 menit baca',
    rating: 4.8,
    ratingCount: 214,
    readers: 3120,
    cover: 'linear-gradient(135deg,#38bdf8,#0369a1)',
    excerpt:
      'Pelajari konsep paling mendasar dalam dunia pemrograman: variabel, tipe data, percabangan, dan perulangan, dengan analogi sederhana yang mudah dicerna.',
    tags: ['pemrograman', 'logika', 'pemula'],
    sections: [
      {
        heading: 'Apa itu Pemrograman?',
        body: 'Pemrograman pada dasarnya adalah cara kita memberi instruksi kepada komputer agar melakukan sesuatu. Bayangkan kamu menulis resep masakan: setiap langkah harus jelas, berurutan, dan tidak ambigu. Komputer mengikuti instruksi persis seperti yang kamu tulis, tidak lebih dan tidak kurang.',
      },
      {
        heading: 'Variabel dan Tipe Data',
        body: 'Variabel adalah wadah untuk menyimpan nilai. Sebuah variabel bisa menampung angka, teks, atau nilai benar/salah. Memahami tipe data membantu kita memilih wadah yang tepat untuk setiap kebutuhan, sehingga program berjalan efisien dan minim kesalahan.',
      },
      {
        heading: 'Percabangan dan Perulangan',
        body: 'Percabangan (if/else) memungkinkan program mengambil keputusan, sementara perulangan (loop) membuat komputer mengerjakan tugas berulang tanpa lelah. Dua konsep ini adalah fondasi dari hampir semua logika program yang akan kamu temui.',
      },
    ],
    references: [
      'Scommerville, I. (2015). Software Engineering.',
      'Dokumentasi resmi MDN Web Docs — JavaScript Basics.',
    ],
  },
  {
    id: 'fotosintesis',
    title: 'Memahami Fotosintesis Secara Menyeluruh',
    category: 'sains',
    author: contributors[2],
    level: 'Menengah',
    duration: '18 menit baca',
    rating: 4.6,
    ratingCount: 98,
    readers: 1540,
    cover: 'linear-gradient(135deg,#34d399,#0f766e)',
    excerpt:
      'Bagaimana tumbuhan mengubah cahaya matahari menjadi energi? Telusuri reaksi terang dan gelap beserta perannya bagi kehidupan di bumi.',
    tags: ['biologi', 'tumbuhan', 'energi'],
    sections: [
      {
        heading: 'Reaksi Terang',
        body: 'Reaksi terang berlangsung di membran tilakoid dan membutuhkan cahaya matahari. Energi cahaya digunakan untuk memecah molekul air, menghasilkan oksigen yang kita hirup serta energi kimia dalam bentuk ATP dan NADPH.',
      },
      {
        heading: 'Siklus Calvin',
        body: 'Pada tahap ini, karbon dioksida dari udara diubah menjadi glukosa menggunakan energi yang telah dihasilkan reaksi terang. Glukosa inilah yang menjadi sumber makanan bagi tumbuhan sekaligus dasar rantai makanan.',
      },
    ],
    references: ['Campbell, N. A. (2017). Biology: A Global Approach.'],
  },
  {
    id: 'public-speaking',
    title: 'Teknik Public Speaking yang Percaya Diri',
    category: 'bahasa',
    author: contributors[3],
    level: 'Pemula',
    duration: '15 menit baca',
    rating: 4.9,
    ratingCount: 311,
    readers: 4870,
    cover: 'linear-gradient(135deg,#a78bfa,#6d28d9)',
    excerpt:
      'Atasi rasa gugup dan sampaikan gagasan dengan jelas. Materi ini membahas struktur pesan, bahasa tubuh, dan latihan praktis.',
    tags: ['komunikasi', 'presentasi'],
    sections: [
      {
        heading: 'Kenali Audiensmu',
        body: 'Sebelum berbicara, pahami siapa yang akan mendengarkan. Menyesuaikan bahasa dan contoh dengan latar belakang audiens membuat pesanmu jauh lebih mengena dan mudah diterima.',
      },
      {
        heading: 'Struktur Tiga Babak',
        body: 'Pembukaan yang menarik, isi yang terstruktur, dan penutup yang berkesan. Pola sederhana ini membantu pendengar mengikuti alur gagasanmu tanpa tersesat.',
      },
    ],
    references: ['Anderson, C. (2016). TED Talks: The Official TED Guide.'],
  },
  {
    id: 'manajemen-keuangan',
    title: 'Manajemen Keuangan Pribadi untuk Mahasiswa',
    category: 'bisnis',
    author: contributors[4],
    level: 'Pemula',
    duration: '20 menit baca',
    rating: 4.7,
    ratingCount: 142,
    readers: 2260,
    cover: 'linear-gradient(135deg,#fb923c,#c2410c)',
    excerpt:
      'Kelola uang saku dengan bijak. Pelajari metode anggaran sederhana, dana darurat, dan kebiasaan menabung sejak dini.',
    tags: ['keuangan', 'menabung', 'anggaran'],
    sections: [
      {
        heading: 'Aturan 50/30/20',
        body: 'Bagi pemasukanmu menjadi 50% kebutuhan, 30% keinginan, dan 20% tabungan. Pembagian sederhana ini menjaga keuangan tetap sehat tanpa membuatmu merasa terlalu dibatasi.',
      },
      {
        heading: 'Mulai Dana Darurat',
        body: 'Sisihkan sedikit demi sedikit hingga terkumpul dana setara tiga bulan pengeluaran. Dana ini menjadi penyelamat ketika hal tak terduga datang.',
      },
    ],
    references: ['Bach, D. (2004). The Automatic Millionaire.'],
  },
  {
    id: 'dasar-desain',
    title: 'Prinsip Dasar Desain Visual',
    category: 'seni',
    author: contributors[1],
    level: 'Menengah',
    duration: '22 menit baca',
    rating: 4.5,
    ratingCount: 87,
    readers: 1310,
    cover: 'linear-gradient(135deg,#f472b6,#be185d)',
    excerpt:
      'Kontras, keselarasan, hierarki, dan ruang. Empat prinsip yang membuat karya visualmu terlihat profesional dan komunikatif.',
    tags: ['desain', 'visual', 'layout'],
    sections: [
      {
        heading: 'Hierarki Visual',
        body: 'Hierarki menuntun mata pembaca dari elemen terpenting menuju yang kurang penting. Dengan mengatur ukuran, warna, dan posisi, kamu mengendalikan urutan informasi yang diterima.',
      },
      {
        heading: 'Ruang Kosong',
        body: 'Ruang kosong bukan ruang terbuang. Ia memberi napas pada desain, meningkatkan keterbacaan, dan membuat elemen penting lebih menonjol.',
      },
    ],
    references: ['Williams, R. (2014). The Non-Designer’s Design Book.'],
  },
  {
    id: 'pola-hidup-sehat',
    title: 'Pola Hidup Sehat di Tengah Kesibukan',
    category: 'kesehatan',
    author: contributors[3],
    level: 'Pemula',
    duration: '12 menit baca',
    rating: 4.4,
    ratingCount: 64,
    readers: 980,
    cover: 'linear-gradient(135deg,#4ade80,#15803d)',
    excerpt:
      'Tips praktis menjaga tubuh dan pikiran tetap bugar meski jadwal padat: tidur, gerak, dan nutrisi seimbang.',
    tags: ['kesehatan', 'kebiasaan'],
    sections: [
      {
        heading: 'Tidur yang Cukup',
        body: 'Tidur berkualitas 7–8 jam memulihkan tubuh dan menajamkan fokus. Jadikan tidur prioritas, bukan sisa waktu setelah segala urusan selesai.',
      },
    ],
    references: ['Walker, M. (2017). Why We Sleep.'],
  },
]

export const articles = [
  {
    id: 'masa-depan-ai-pendidikan',
    title: 'Masa Depan AI dalam Dunia Pendidikan',
    category: 'teknologi',
    author: contributors[0],
    date: '12 Mei 2025',
    readTime: '6 menit',
    likes: 342,
    saves: 128,
    popularity: 95,
    cover: 'linear-gradient(135deg,#38bdf8,#0369a1)',
    excerpt:
      'Kecerdasan buatan tidak menggantikan guru, melainkan memberdayakan mereka. Bagaimana AI membentuk pembelajaran yang lebih personal?',
    body: [
      'Selama beberapa tahun terakhir, kecerdasan buatan berkembang dari sekadar wacana menjadi alat yang benar-benar hadir di ruang kelas. Dari tutor virtual hingga sistem penilaian otomatis, teknologi ini perlahan mengubah cara kita belajar.',
      'Yang menarik, AI paling bermanfaat bukan ketika ia menggantikan peran manusia, melainkan ketika ia memperkuatnya. Guru dapat memanfaatkan AI untuk memahami kesulitan tiap siswa secara individual, lalu memberi perhatian yang lebih tepat sasaran.',
      'Tentu ada tantangan: privasi data, kesenjangan akses, dan risiko ketergantungan. Karena itu, adopsi AI di pendidikan harus dibarengi literasi digital yang kuat agar manfaatnya merata dan etis.',
      'Pada akhirnya, teknologi hanyalah alat. Arah dan nilai tetap ditentukan oleh manusia yang menggunakannya.',
    ],
  },
  {
    id: 'belajar-konsisten',
    title: 'Rahasia Belajar Konsisten Tanpa Burnout',
    category: 'sosial',
    author: contributors[3],
    date: '3 Mei 2025',
    readTime: '5 menit',
    likes: 521,
    saves: 240,
    popularity: 98,
    cover: 'linear-gradient(135deg,#fbbf24,#b45309)',
    excerpt:
      'Konsistensi mengalahkan intensitas. Pelajari cara membangun ritme belajar yang berkelanjutan tanpa kehabisan tenaga.',
    body: [
      'Banyak orang memulai dengan semangat membara: belajar berjam-jam tanpa henti. Sayangnya, semangat itu sering padam secepat ia menyala. Kuncinya bukan seberapa keras, melainkan seberapa konsisten.',
      'Teknik sederhana seperti sesi 25 menit diselingi istirahat (Pomodoro) terbukti menjaga fokus tetap segar. Otak butuh jeda untuk mengonsolidasi informasi.',
      'Rayakan kemenangan kecil. Setiap halaman yang selesai, setiap konsep yang dipahami, adalah langkah maju yang layak diapresiasi.',
    ],
  },
  {
    id: 'menulis-yang-baik',
    title: 'Cara Menulis yang Jernih dan Berkesan',
    category: 'bahasa',
    author: contributors[1],
    date: '28 April 2025',
    readTime: '7 menit',
    likes: 198,
    saves: 76,
    popularity: 82,
    cover: 'linear-gradient(135deg,#a78bfa,#6d28d9)',
    excerpt:
      'Tulisan yang baik bukan yang rumit, melainkan yang mudah dipahami. Berikut prinsip menulis jernih ala penulis berpengalaman.',
    body: [
      'Menulis dengan jernih dimulai dari berpikir jernih. Sebelum menyusun kalimat, pastikan kamu benar-benar memahami apa yang ingin disampaikan.',
      'Gunakan kalimat pendek, hindari jargon yang tidak perlu, dan baca ulang tulisanmu dengan suara keras. Telinga sering menangkap kejanggalan yang luput dari mata.',
      'Revisi adalah tempat tulisan menjadi hidup. Draf pertama hanyalah bahan mentah; keindahan muncul saat kamu memangkas yang berlebih.',
    ],
  },
  {
    id: 'wirausaha-muda',
    title: 'Memulai Wirausaha dari Kampus',
    category: 'bisnis',
    author: contributors[4],
    date: '20 April 2025',
    readTime: '8 menit',
    likes: 276,
    saves: 154,
    popularity: 88,
    cover: 'linear-gradient(135deg,#fb923c,#c2410c)',
    excerpt:
      'Tidak perlu modal besar untuk memulai. Pelajari langkah pertama membangun usaha sembari tetap kuliah.',
    body: [
      'Banyak usaha sukses lahir dari masalah sederhana yang dialami sehari-hari. Perhatikan keluhan di sekitarmu — di sanalah peluang sering bersembunyi.',
      'Mulai dari skala kecil, uji ide ke teman terdekat, dan perbaiki berdasarkan masukan mereka. Jangan menunggu sempurna untuk memulai.',
      'Kelola waktu dengan disiplin. Wirausaha sambil kuliah menuntut prioritas yang jelas antara belajar dan membangun usaha.',
    ],
  },
  {
    id: 'sains-keseharian',
    title: 'Sains di Balik Secangkir Kopi',
    category: 'sains',
    author: contributors[2],
    date: '15 April 2025',
    readTime: '4 menit',
    likes: 167,
    saves: 59,
    popularity: 79,
    cover: 'linear-gradient(135deg,#34d399,#0f766e)',
    excerpt:
      'Mengapa kopi membuat kita terjaga? Telusuri kerja kafein dan kimia di balik aroma yang menggugah ini.',
    body: [
      'Kafein bekerja dengan memblokir adenosin, senyawa yang membuat kita mengantuk. Itulah mengapa secangkir kopi terasa membangunkan.',
      'Aroma kopi berasal dari ratusan senyawa volatil yang terbentuk saat biji dipanggang. Setiap tingkat sangrai menghasilkan profil rasa yang berbeda.',
    ],
  },
]

export const forumTopics = [
  {
    id: 'tips-belajar-coding',
    title: 'Bagaimana cara efektif belajar coding secara otodidak?',
    category: 'teknologi',
    author: contributors[4],
    time: '2 jam lalu',
    replies: 24,
    upvotes: 56,
    solved: true,
    body: 'Aku baru mulai belajar pemrograman secara mandiri dan kadang bingung harus mulai dari mana. Apakah lebih baik fokus pada satu bahasa dulu atau langsung membuat proyek kecil? Mohon sarannya dari teman-teman yang sudah berpengalaman.',
    answers: [
      {
        author: contributors[0],
        time: '1 jam lalu',
        upvotes: 18,
        accepted: true,
        body: 'Fokus satu bahasa dulu sampai paham konsep dasarnya, lalu langsung buat proyek kecil. Belajar sambil praktik jauh lebih cepat melekat daripada hanya membaca teori.',
      },
      {
        author: contributors[2],
        time: '45 menit lalu',
        upvotes: 9,
        accepted: false,
        body: 'Setuju. Tambahan: jangan takut error. Justru dari memperbaiki error kamu paling banyak belajar.',
      },
    ],
  },
  {
    id: 'rekomendasi-buku-sains',
    title: 'Rekomendasi buku sains populer untuk pemula?',
    category: 'sains',
    author: contributors[3],
    time: '5 jam lalu',
    replies: 12,
    upvotes: 31,
    solved: false,
    body: 'Lagi cari bacaan sains yang ringan tapi tetap berbobot untuk mengisi waktu luang. Ada rekomendasi yang bahasanya tidak terlalu teknis?',
    answers: [
      {
        author: contributors[1],
        time: '3 jam lalu',
        upvotes: 7,
        accepted: false,
        body: 'Coba "A Short History of Nearly Everything" karya Bill Bryson. Bahasanya mengalir dan menyenangkan.',
      },
    ],
  },
  {
    id: 'mengatasi-gugup-presentasi',
    title: 'Tips mengatasi gugup saat presentasi di depan kelas?',
    category: 'bahasa',
    author: contributors[0],
    time: '1 hari lalu',
    replies: 38,
    upvotes: 72,
    solved: true,
    body: 'Setiap kali presentasi, tangan selalu gemetar dan suara bergetar. Bagaimana cara teman-teman mengatasinya?',
    answers: [
      {
        author: contributors[3],
        time: '22 jam lalu',
        upvotes: 25,
        accepted: true,
        body: 'Latihan di depan cermin atau rekam dirimu sendiri. Semakin familiar dengan materi, semakin berkurang rasa gugupnya. Tarik napas dalam sebelum mulai juga sangat membantu.',
      },
    ],
  },
  {
    id: 'manajemen-waktu-kuliah',
    title: 'Cara membagi waktu antara kuliah, organisasi, dan istirahat?',
    category: 'sosial',
    author: contributors[1],
    time: '2 hari lalu',
    replies: 19,
    upvotes: 44,
    solved: false,
    body: 'Jadwal makin padat dan rasanya 24 jam tidak cukup. Bagaimana kalian mengatur prioritas tanpa mengorbankan kesehatan?',
    answers: [],
  },
]

// Stat ringkas untuk landing page
export const platformStats = [
  { label: 'Materi tersedia', value: '1.200+' },
  { label: 'Artikel edukasi', value: '3.400+' },
  { label: 'Kontributor aktif', value: '850+' },
  { label: 'Diskusi komunitas', value: '12.000+' },
]

export function getCategory(id) {
  return categories.find((c) => c.id === id) || { label: id, color: '#0ea5e9' }
}
