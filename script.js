// --- Data Mockups ---
const memberData = [
    {
        name: "Mrs. Prasakti Nur Azizah",
        role: "Wali Kelas",
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=Milo",
        absen: "-",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Wahyu Farich Nuril Ichsan",
        role: "Web Master / Seksi Kebersihan",
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=Luna",
        absen: "33",
        achievements: [
            "Juara 1 Lomba Karya Tulis Ilmiah Metronia UPN Jogja 2025",
            "Berhasil mencapai rank Immortal di umur 16 Tahun",
            "Juara 1 Lomba Video Literasi SMK Migas Cepu 2025",
            "Semifinalis Lomba Karya Tulis Ilmiah Nasional Mechanical Fair Universitas Gajah Mada 2026"
            ]
    },
    { 
        name: "Fardhan Tyno Gemilang Pratama", 
        role: "Ketua Kelas", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=Sophie",
        absen: "15",
        achievements: [
            "Juara 1 Lomba Karya Tulis Ilmiah Metronia UPN Jogja 2025",
            "Berhasil mencapai rank Immortal di umur 16 Tahun",
            "Semifinalis Lomba Karya Tulis Ilmiah Nasional Mechanical Fair Universitas Gajah Mada 2026",
        ]
    },
    { 
        name: "David Azka Fauzan", 
        role: "Wakil Ketua", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=Felix",
        absen: "13",
        achievements: [
            "Juara 2 Lomba Tarik Tambang Classmeet on Chemistry 2026",
            "Berhasil mencapai rank immortal di umur 16 Tahun"
        ]
    },
    { 
        name: "Afria Nurseha Distiansa", 
        role: "Sekretaris", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=Jawa",
        absen: "2",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Kezia Arta Uli Sibarani", 
        role: "Sekretaris", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=S",
        absen: "20",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Aisya Atika Salma Al Abrori", 
        role: "Bendahara", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=Jawir",
        absen: "4",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Elsa Hanum Patrisya", 
        role: "Bendahara", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=Salma",
        absen: "14",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Aurelia Vanda Siswanto", 
        role: "Seksi kebersihan", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=Sak",
        absen: "9",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Abyan Bahy Dzaky", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=Sam",
        absen: "1",
        achievements: ["Berhasil mencapai rank Immortal di umur 16 Tahun",]
    },
    { 
        name: "Ahmad Rizky Annur Al-aflana", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=sx",
        absen: "3",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Alvian Zaki De Azzuri", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=sp",
        absen: "5",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Alviano Fadhillah Ilham", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=kj",
        absen: "6",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Andhika Alvino Adetyawan", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=kjs",
        absen: "7",
        achievements: ["Berhasil mencapai rank Immortal di umur 16 Tahun"]
    },
    { 
        name: "Araya Sandrina Ramadhani", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=stk",
        absen: "8",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Callista Ramadhani Kirana Putri", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=stkp",
        absen: "10",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Cantika Cahaya Qur'ani", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=ks",
        absen: "11",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Clara Jecklyn Priskila Agaki", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=ksj",
        absen: "12",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Farida Dwi Cahyani", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?eyesVariant=sensor&mouthVariant=smile01&backgroundColor=b46bd6&seed=jjk",
        absen: "16",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Fatih Janitra", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=t",
        absen: "17",
        achievements: ["Berhasil mencapai rank Immortal di umur 16 Tahun"]
    },
    { 
        name: "Firmansyah Arta Mirza", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=tr",
        absen: "18",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Hasna Nur Aulia", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=trl",
        absen: "19",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Kristian Junior", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=pl",
        absen: "21",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Melati Wahyu Putri Andini", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=pljd",
        absen: "22",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Muhammad Atha Ulayya", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=nuril",
        absen: "23",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Muhammad Raditya Nur Ramadhan", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=2",
        absen: "24",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Myesha Nafeeza Ayu Alfahril", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=sr",
        absen: "25",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Narendra Diaz Putra Refaldo", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=pk",
        absen: "26",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Nazya Khayla Mayesa", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=da",
        absen: "27",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Raihan Javas Nararya", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=way",
        absen: "28",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Rizky Anggi Sasongko", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=wayui",
        absen: "29",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Rizqika Anza Khairunnisa", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=sowa",
        absen: "30",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Samuel Victorio Richie Putra Singh", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=sowak",
        absen: "31",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    },
    { 
        name: "Takbir Fajar Utomo", 
        role: "Anggota", 
        avatar: "https://api.dicebear.com/10.x/bottts-neutral/svg?seed=karl",
        absen: "32",
        achievements: ["Membimbing angkatan 63 dengan penuh kesabaran"]
    }
];

const achievementData = [
    {
        year: "17 - 18 Oktober 2026",
        title: "Juara 2 Lomba National Innovation Project Ichevo Institut Sepuluh Nopember 2026",
        desc: "Delegasi dari kelas kami berhasil meraih Juara 2 dalam Lomba National Innovation Project Ichevo Institut Sepuluh Nopember 2026, menunjukkan kemampuan penelitian dan inovasi yang luar biasa.",
        owner: "Fardhan Tyno, Kristian Junior & Wahyu Farich",
        icon: "fa-medal",
        color: "text-brand-accent",
        image: "data/prestasi/its/1.jpeg"
    },
    {
        year: "12 Oktober 2026",
        title: "Juara 2 Aramco JA WE Challenge 2026",
        desc: "Salah satu anggota dari kelas kami berhasil meraih Juara 2 dalam Aramco JA WE Challenge 2026, menunjukkan kemampuan akademik dan pemahaman bisnis yang luar biasa. Untuk selanjutnya, Alvian akan mewakili SMK Migas Cepu pada tahap Internasional di Singapura.",
        owner: "Alvian Zaki De Azzuri",
        icon: "fa-medal",
        color: "text-brand-accent",
        image: "data/prestasi/sg/1.jpeg"
    },
    {
        year: "22 Juni 2026",
        title: "Juara 3 Tournament Mobile Legends Piala Kapolres Blora 2026",
        desc: "Salah satu anggota kelas kami berhasil meraih Juara 3 dalam Tournament Mobile Legends Piala Kapolres Blora 2026 dalam rangka Hari Bayangkara ke-80 Polri, menunjukkan kekompakan dan strategi yang solid di medan pertempuran virtual.",
        owner: "Fatih Janitra",
        icon: "fa-medal",
        color: "text-brand-accent",
        image: "data/prestasi/polres/1.webp"
    },
    {
        year: "15 Juni 2026",
        title: "Juara 1 Lomba Kebersihan Kelas Classmeet on Chemistry 2026",
        desc: "Kelas kami berhasil meraih Juara 1 dalam Lomba Kebersihan Kelas pada ajang Classmeet on Chemistry 2026, menunjukkan dedikasi dan kerja sama yang luar biasa dalam menjaga kebersihan dan kerapian lingkungan kelas.",
        owner: "Seluruh Anggota Kelas",
        icon: "fa-trophy",
        color: "text-yellow-400",
        image: "data/prestasi/kebersihan/1.webp"
    },
    {
        year: "15 Juni 2026",
        title: "Juara 1 Lomba Tumpeng Classmeet on Chemistry 2026",
        desc: "Kelas kami berhasil meraih Juara 1 dalam Lomba Tumpeng pada ajang Classmeet on Chemistry 2026, menunjukkan kreativitas dan kerja sama yang luar biasa dalam menciptakan hidangan lezat.",
        owner: "Aisya Atika, Hasna Nur, Melati Wahyu, Nazya Khayla, Rizqika Anza",
        icon: "fa-utensils",
        color: "text-orange-400",
        image: "data/prestasi/tumpeng/1.webp"
    },
    {
        year: "15 Juni 2026",
        title: "Juara 2 Lomba Tarik Tambang Classmeet on Chemistry 2026",
        desc: "Kelas kami berhasil meraih Juara 2 dalam Lomba Tarik Tambang pada ajang Classmeet on Chemistry 2026, menunjukkan kekompakan dan strategi yang solid di medan pertempuran.",
        owner: "Alvian Zaki, Alviano Fadhillah, David Azka, Firman Arta, Javas Nararya, Samuel Victorio, Takbir Fajar",
        icon: "fa-hand-rock",
        color: "text-red-400",
        image: "data/prestasi/tambang/1.webp"
    },
    {
        year: "15 Juni 2026",
        title: "Juara 3 Garnish Classmeet on Chemistry 2026",
        desc: "Kelas kami berhasil meraih Juara 3 dalam Lomba Garnish pada ajang Classmeet on Chemistry 2026, menunjukkan kreativitas dan keahlian dalam menghias buah dengan tampilan yang menarik.",
        owner: "Afria Nurseha, Araya Sandrina, Callista Ramadhani, Farida Dwi",
        icon: "fa-lemon",
        color: "text-green-400",
        image: "data/prestasi/garnish/1.webp"
    },
    {
        year: "16 Mei 2026",
        title: "Semifinalist National Essay Competition Integrated Youth Renewable Energy Festival (IYREF) 2026",
        desc: "Salah satu anggota kelas kami berhasil menjadi Semifinalis dalam Lomba Esai Nasional Integrated Youth Renewable Energy Festival (IYREF) 2026, menunjukkan kemampuan berpikir kritis dan keterampilan menulis yang baik.",
        owner: "Myesha Nafeeza",
        icon: "fa-book",
        color: "text-blue-400"
    },
    {
        year: "12 Mei 2026",
        title: "Juara Harapan 1 Lomba National Schools Debating Championship Blora 2026",
        desc: "Delegasi dari kelas kami berhasil meraih Juara Harapan 1 dalam Lomba National Schools Debating Championship Blora 2026, menunjukkan kemampuan berbicara dan berdebat yang luar biasa.",
        owner: "Clara Jecklyn, Kezia Arta, Rizqika Anza",
        icon: "fa-comments",
        color: "text-yellow-400",
        image: "data/prestasi/debat/1.webp"
    },
    {
        year: "30 April 2026",
        title: "Juara Harapan 3 Lomba Desain Poster FLS3N 2026",
        desc: "Salah satu anggota kelas kami berhasil meraih Juara Harapan 3 dalam Lomba Desain Poster FLS3N 2026, menunjukkan kreativitas dan kemampuan desain yang luar biasa.",
        owner: "Farida Dwi",
        icon: "fa-paintbrush",
        color: "text-purple-400",
        image: "data/prestasi/fls3n/1.webp"
    },
    {
        year: "30 April 2026",
        title: "Peserta Lomba Seni & Sastra FLS3N 2026",
        desc: "Salah satu anggota kelas kami berhasil menjadi Peserta dan menyelesaikan Lomba Seni & Sastra FLS3N 2026, menunjukkan kreativitas dan kemampuan seni yang luar biasa.",
        owner: "Myesha Nafeeza",
        icon: "fa-music",
        color: "text-blue-400",
    },
    {
        year: "24 April 2026",
        title: "Juara 1 Fashion Show Memperingati Hari Kartini 2026",
        desc: "Kelas kami berhasil meraih Juara 1 dalam Fashion Show Memperingati Hari Kartini 2026, menunjukkan kreativitas dan keahlian dalam menampilkan busana yang memukau.",
        owner: "Fatih Janitra, Nazya Khayla",
        icon: "fa-tshirt",
        color: "text-pink-400",
        image: "data/prestasi/fashion/1.webp"
    },
    {
        year: "23 April 2026",
        title: "Juara 2 Lomba Esport Mobile Legends dalam RangkaHUT SMANDA Ke 34 Tahun 2026",
        desc: "Salah satu anggota kelas kami berhasil meraih Juara 2 dalam Lomba Esport Mobile Legends HUT SMANDA Ke 34 2026, menunjukkan kekompakan dan strategi yang solid di medan pertempuran virtual.",
        owner: "Fatih Janitra",
        icon: "fa-gamepad",
        color: "text-brand-accent",
        image: "data/prestasi/smanda/1.webp"
    },
    { 
        year: "29 Maret 2026", 
         title: "Juara 1 Lomba Karya Tulis Ilmiah Aerospaace Undip 2026", 
         desc: "Berhasil meraih Juara 1 dalam Lomba Karya Tulis Ilmiah (LKTI) Nasional Aerospace di Universitas Diponegoro dengan karya inovasi Transformasi Limbah Biji Bintaro.", 
         owner: "Fardhan Tyno, Kristian Junior & Wahyu Farich",
         icon: "fa-medal", 
         color: "text-brand-light", 
         image: "data/prestasi/undip/1.jpg" 
    },
    {
        year: "23 Februari 2026",
        title: "Finalist Lomba Fanart Artbility Unnes 2026",
        desc: "Salah satu anggota kelas kami berhasil menjadi Finalist dalam Lomba Fanart Artbility Unnes 2026, menunjukkan kreativitas dan kemampuan seni yang luar biasa.",
        owner: "Farida Dwi",
        icon: "fa-palette",
        color: "text-purple-400",
        image: "data/prestasi/artability/1.webp"
    },
    {
        year: "25 Januari 2026",
        title: "Gold Medalist Olimpiade Sains Nusantara (OSKANTARA) Kimia 2026",
        desc: "Salah satu anggota kelas kami berhasil meraih Medali Emas dalam Olimpiade Sains Nusantara (OSKANTARA) Kimia 2026, menunjukkan kemampuan akademik dan pemahaman kimia yang luar biasa.",
        owner: "Myesha Nafeeza",
        icon: "fa-medal",
        color: "text-brand-accent",
    },
    {
        year: "11 Februari 2026",
        title: "Peserta Leadership Problem-Solving with AI University of Oxford 2026",
        desc: "Salah satu anggota kelas kami berhasil menjadi Peserta dan menyelesaikan event Leadership Problem-Solving with AI University of Oxford 2026, menunjukkan kemampuan akademik dan pemahaman teknologi yang luar biasa.",
        owner: "Myesha Nafeeza",
        icon: "fa-award",
        color: "text-brand-accent",
    },
    {
        year: "4 Januari 2026",
        title: "Juara 2 Tournament Mobile Legends HUT PPSDM ke 60",
        desc: "Anggota kelas kami berhasil meraih Juara 2 dalam Tournament Mobile Legends HUT PPSDM ke 60, menunjukkan kekompakan dan strategi yang solid di medan pertempuran virtual.",
        owner: "Fardhan Tyno, Fatih Janitra,",
        icon: "fa-medal",
        color: "text-brand-accent",
        image: "data/prestasi/ppsdm/1.webp"
    },
    {
        year: "18 Desember 2025",
        title: "Juara 1 Lomba Resensi Buku SMK Migas Cepu 2025",
        desc: "Salah satu anggota kelas kami berhasil meraih Juara 1 dalam Lomba Resensi Buku SMK Migas Cepu 2025, menunjukkan kemampuan analisis dan penulisan yang luar biasa.",
        owner: "Fardhan Tyno",
        icon: "fa-book",
        color: "text-brand-accent",
        image: "data/prestasi/resensi/1.jpeg"
    },
    {
        year: "18 Desember 2025",
        title: "Juara 1 Lomba Mading Kelas SMK Migas Cepu 2025",
        desc: "Kelas kami berhasil meraih Juara 1 dalam Lomba Mading Kelas SMK Migas Cepu 2025, menunjukkan kreativitas dan kerja sama yang luar biasa dalam menyajikan informasi secara visual.",
        owner: "Seluruh Anggota Kelas",
        icon: "fa-newspaper",
        color: "text-brand-accent",
        image: "data/prestasi/mading/1.jpeg"
    },
    {
        year: "16 Desember 2025",
        title: "Finalist Provinsi Olimpiade PAI FAIR 2025",
        desc: "Salah satu anggota kelas kami berhasil menjadi Finalist Provinsi dalam Olimpiade PAI FAIR 2025, menunjukkan kemampuan akademik dan pemahaman agama yang luar biasa.",
        owner: "Farida Dwi",
        icon: "fa-award",
        color: "text-brand-accent",
        image: "data/prestasi/pai/1.webp"
    },
    {
        year: "16 Desember 2025",
        title: "Finalist Provinsi Olimpiade PAI FAIR 2025",
        desc: "Salah satu anggota kelas kami berhasil menjadi Finalist Provinsi dalam Olimpiade PAI FAIR 2025, menunjukkan kemampuan akademik dan pemahaman agama yang luar biasa.",
        owner: "Myesha Nafeeza",
        icon: "fa-award",
        color: "text-brand-accent",
    },
    {
        year: "21-22 November 2025",
        title: "Juara 1 Lomba Karya Tulis Ilmiah Metronia UPN Jogja 2025",
        desc: "Delegasi dari kelas kami berhasil meraih Juara 1 dalam Lomba Karya Tulis Ilmiah Metronia UPN Jogja 2025, menunjukkan kemampuan penelitian dan penulisan ilmiah yang luar biasa.",
        owner: "Fardhan Tyno, Kristian Junior & Wahyu Farich",
        icon: "fa-medal",
        color: "text-brand-accent",
        image: "data/prestasi/upn/1.webp"
    },
    {
        year: "1 Oktober 2025",
        title: "Gold Medalist Olimpiade Guru & Pelajar Nasional (OGPN) Biologi 2025",
        desc: "Salah satu anggota kelas kami berhasil meraih Medali Emas dalam Olimpiade Guru & Pelajar Nasional (OGPN) Biologi 2025, menunjukkan kemampuan akademik dan pemahaman biologi yang luar biasa.",
        owner: "Elsa Hanum",
        icon: "fa-medal",
        color: "text-brand-accent",
        image: "data/prestasi/ogpn/1.webp"
    },
    {
        year: "10 Agustus 2025",
        title: "Gold Medalist Olimpiade Hari Kemerdekaan Nasional (OHKN) Bahasa Indonesia 2025",
        desc: "Salah satu anggota kelas kami berhasil meraih Medali Emas dalam Olimpiade Hari Kemerdekaan Nasional (OHKN) Bahasa Indonesia 2025, menunjukkan kemampuan akademik dan pemahaman bahasa Indonesia yang luar biasa.",
        owner: "Myesha Nafeeza",
        icon: "fa-medal",
        color: "text-brand-accent",
    },
    {
        year: "10 Agustus 2025",
        title: "Finalist Olimpiade Hari Kemerdekaan Nasional (OHKN) Bahasa Inggris 2025",
        desc: "Salah satu anggota kelas kami berhasil menjadi Finalist dalam Olimpiade Hari Kemerdekaan Nasional (OHKN) Bahasa Inggris 2025, menunjukkan kemampuan akademik dan pemahaman bahasa Inggris yang luar biasa.",
        owner: "Myesha Nafeeza",
        icon: "fa-medal",
        color: "text-brand-accent",
    },
    {
        year: "10 Agustus 2025",
        title: "Gold Medalist Olimpiade Hari Kemerdekaan Nasional (OHKN) Matematika 2025",
        desc: "Salah satu anggota kelas kami berhasil meraih Medali Emas dalam Olimpiade Hari Kemerdekaan Nasional (OHKN) Matematika 2025, menunjukkan kemampuan akademik dan pemahaman matematika yang luar biasa.",
        owner: "Myesha Nafeeza",
        icon: "fa-medal",
        color: "text-brand-accent",
    },
    {
        year: "2 Mei 2025",
        title: "Juara 1 Fashion Show dalam Rangka Memperingati Hari Pahlaman Nasional 2025",
        desc: "Kelas kami berhasil meraih Juara 1 dalam Fashion Show dalam rangka memperingati Hari Pahlawan Nasional 2025, menunjukkan kreativitas dan keahlian dalam menampilkan busana yang memukau.",
        owner: "Afria Nu Seha, Samuel Victorio",
        icon: "fa-medal",
        color: "text-brand-accent",
        image: "data/prestasi/fashion 2/1.webp"
    },
    {
        year: "2 Maret 2025",
        title: "Juara 1 Umum National Science Odyssey (NSO) PAI 2025",
        desc: "Salah satu anggota kelas kami berhasil meraih Juara 1 Umum dalam National Science Odyssey (NSO) PAI 2025, menunjukkan kemampuan akademik dan pemahaman agama yang luar biasa.",
        owner: "Myesha Nafeeza",
        icon: "fa-medal",
        color: "text-brand-accent",
        image: "data/prestasi/agama/1.webp"
    },
    {
        year: "17 Februari 2025",
        title: "Gold Medalist Pekan Olimpiade Sains Nasional (POSN) Biologi 2025",
        desc: "Salah satu anggota kelas kami berhasil meraih Medali Emas dalam Pekan Olimpiade Sains Nasional (POSN) Biologi 2025, menunjukkan kemampuan akademik dan pemahaman biologi yang luar biasa.",
        owner: "Elsa Hanum",
        icon: "fa-medal",
        color: "text-brand-accent",
        image: "data/prestasi/posn/1.webp"
    },
    {
        year: "2 November 2024",
        title: "Finalist Lomba Musik Band Festival Musik BBKT Blora 2024",
        desc: "Anggota kelas kami berhasil menjadi Finalist dalam Lomba Musik Band Festival Musik BBKT Blora 2024, menunjukkan bakat dan kemampuan musikal yang luar biasa.",
        owner: "Aisya Atika, Alviano Fadhillah, Aurelia Vanda, Krsitian Junior",
        icon: "fa-music",
        color: "text-brand-accent",
        image: "data/prestasi/band/1.webp"
    },
    {
        year: "25 Agustus 2024",
        title: "Juara 3 Karate Kyokushin Tingkat Nasional 2024",
        desc: "Salah satu anggota kelas kami berhasil meraih Juara 3 dalam Kejuaraan Karate Kyokushin Tingkat Nasional 2024, menunjukkan kemampuan bela diri dan disiplin yang luar biasa.",
        owner: "Samuel Victorio",
        icon: "fa-medal",
        color: "text-brand-accent",
        image: "data/prestasi/karate/1.webp"
    },
];

const kegiatanData = [
    {
        title: "Mempeingati Hari Guru Nasional 2026",
        date: "25 November 2026",
        shortInfo: "Momen spesial untuk menghormati para pahlawan pendidikan. Rekam jejak keseruan, tawa, dan perjuangan seluruh siswa-siswi di Hari Guru Nasional SMK Migas Cepu.",
        image: "data/kegiatan/guruu/1.webp",
        photos: [
            "data/kegiatan/guruu/1.webp", "data/kegiatan/guruu/2.webp", "data/kegiatan/guruu/3.webp", "data/kegiatan/guruu/4.webp",
        ]
    },
    {
        title: "Gladi Bersih dalam rangka persiapan Tes Kemampuan Akademik 2026",
        date: "5 November 2026",
        shortInfo: "Momen persiapan terakhir sebelum menghadapi Tes Kemampuan Akademik 2026. Rekam jejak keseruan, tawa, dan perjuangan seluruh siswa-siswi di Gladi Bersih SMK Migas Cepu.",
        image: "data/kegiatan/tka/1.webp",
        photos: [
            "data/kegiatan/tka/1.webp"
        ]
    },
    {
        title: "Classmeet on Chemistry 2026",
        date: "Juni 2026",
        shortInfo: "Rekam jejak keseruan, tawa, dan perjuangan seluruh siswa-siswi di Classmeeting SMK Migas Cepu.",
        image: "data/kegiatan/coc/1.webp",
        photos: [
            "data/kegiatan/coc/2.webp", "data/kegiatan/coc/3.webp", "data/kegiatan/coc/4.webp",
            "data/kegiatan/coc/5.webp", "data/kegiatan/coc/6.webp", "data/kegiatan/coc/7.webp",
            "data/kegiatan/coc/8.webp", "data/kegiatan/coc/9.webp", "data/kegiatan/coc/10.webp",
            "data/kegiatan/coc/11.webp", "data/kegiatan/coc/12.webp"
        ]
    },
    {
        title: "Kunjungan Expo PEM Akamigas Cepu",
        date: "13 Mei 2026",
        shortInfo: "Meluaskan cakrawala dan mengintip masa depan industri energi. Potret keseruan kunjungan kelas kami ke Expo PEM Akamigas Cepu, wadah eksplorasi teknologi dan inovasi.",
        image: "data/kegiatan/expo/1.webp", 
        photos: ["data/kegiatan/expo/1.webp", "data/kegiatan/expo/2.webp", "data/kegiatan/expo/3.webp"]
    },
    {
        title: "Fashion Show Memperingati Hari Kartini 2026",
        date: "24 April 2026",
        shortInfo: "Semangat Kartini, Pesona Minangkabau! Potret penampilan kelas kami di ajang Fashion Show Hari Kartini SMK Migas Cepu.",
        image: "data/kegiatan/kartini/1.webp", 
        photos: ["data/kegiatan/kartini/1.webp", "data/kegiatan/kartini/2.webp", "data/kegiatan/kartini/3.webp", "data/kegiatan/kartini/4.webp", "data/kegiatan/kartini/5.webp"]
    },
    {
        title: "Upacara Memperingati Hari Kartini",
        date: "21 April 2026",
        shortInfo: "Keseragaman dalam keberagaman adat Nusantara. Kilas balik momen upacara Hari Kartini SMK Migas Cepu.",
        image: "data/kegiatan/kartini2/1.webp", 
        photos: ["data/kegiatan/kartini2/1.webp", "data/kegiatan/kartini2/2.webp", "data/kegiatan/kartini2/3.webp", "data/kegiatan/kartini2/4.webp"]
    },
    {
        title: "Buka Bersama 2026",
        date: "18 Maret 2026",
        shortInfo: "Satu meja, sejuta cerita. Kilas balik keseruan agenda bukber kelas kami tahun ini momen berharga untuk rehat sejenak, berbagi tawa, dan memperkuat kekompakan antar siswa.",
        image: "data/kegiatan/bukber/1.webp", 
        photos: ["data/kegiatan/bukber/1.webp", "data/kegiatan/bukber/2.webp", "data/kegiatan/bukber/3.webp", "data/kegiatan/bukber/4.webp", "data/kegiatan/bukber/5.webp", "data/kegiatan/bukber/6.webp", "data/kegiatan/bukber/7.webp", "data/kegiatan/bukber/8.webp"]
    },
    {
        title: "Tarawih Bersama di SMK Migas Cepu",
        date: "5 Maret 2026",
        shortInfo: "Sejuknya malam Ramadhan dalam balutan ibadah bersama. Kilas balik momen tarawih berjamaah kelas kami, wujud keserasian dalam iman dan kebersamaan di lingkungan sekolah.",
        image: "data/kegiatan/tarawih/1.webp", 
        photos: ["data/kegiatan/tarawih/1.webp", "data/kegiatan/tarawih/2.webp", "data/kegiatan/tarawih/3.webp", "data/kegiatan/tarawih/4.webp"]
    },
    {
        title: "Energy Quest: Kunjungan ke Dua Industri Migas",
        date: "19 Januari 2026",
        shortInfo: "Belajar langsung dari dua sisi dunia migas: modernitas industri di CPP Gundih dan kearifan lokal di Teksas Wonocolo. Intip potret perjalanan lapangan kelas kami dalam memperluas wawasan industri migas.",
        image: "data/kegiatan/kunjungan/1.webp", 
        photos: [
            "data/kegiatan/kunjungan/1.webp", "data/kegiatan/kunjungan/2.webp", "data/kegiatan/kunjungan/3.webp",
            "data/kegiatan/kunjungan/4.webp", "data/kegiatan/kunjungan/5.webp", "data/kegiatan/kunjungan/6.webp",
            "data/kegiatan/kunjungan/7.webp", "data/kegiatan/kunjungan/8.webp", "data/kegiatan/kunjungan/9.webp",
            "data/kegiatan/kunjungan/10.webp", "data/kegiatan/kunjungan/11.webp", "data/kegiatan/kunjungan/12.webp",
            "data/kegiatan/kunjungan/13.webp", "data/kegiatan/kunjungan/14.webp", "data/kegiatan/kunjungan/15.webp",
            "data/kegiatan/kunjungan/16.webp", "data/kegiatan/kunjungan/17.webp", "data/kegiatan/kunjungan/18.webp",
            "data/kegiatan/kunjungan/19.webp", "data/kegiatan/kunjungan/20.webp", "data/kegiatan/kunjungan/21.webp",
            "data/kegiatan/kunjungan/22.webp", "data/kegiatan/kunjungan/23.webp"
        ]
    },
    {
        title: "Bakar-bakar dan Nongkrong Spesial Tahun Baru",
        date: "12 Desember 2025",
        shortInfo: "Aroma panggangan, riuh tawa, dan cerita yang tak ada habisnya. Kilas balik momen keakraban kelas kami menghabiskan malam tahun baru bersama membakar semangat lama untuk menyambut harapan baru!",
        image: "data/kegiatan/bakaran/1.webp", 
        photos: [
            "data/kegiatan/bakaran/1.webp", "data/kegiatan/bakaran/2.webp", "data/kegiatan/bakaran/3.webp",
            "data/kegiatan/bakaran/4.webp", "data/kegiatan/bakaran/5.webp", "data/kegiatan/bakaran/6.webp",
            "data/kegiatan/bakaran/7.webp", "data/kegiatan/bakaran/8.webp", "data/kegiatan/bakaran/9.webp",
            "data/kegiatan/bakaran/10.webp", "data/kegiatan/bakaran/11.webp", "data/kegiatan/bakaran/12.webp",
            "data/kegiatan/bakaran/13.webp", "data/kegiatan/bakaran/14.webp", "data/kegiatan/bakaran/15.webp",
            "data/kegiatan/bakaran/16.webp", "data/kegiatan/bakaran/17.webp", "data/kegiatan/bakaran/18.webp",
            "data/kegiatan/bakaran/19.webp", "data/kegiatan/bakaran/20.webp", "data/kegiatan/bakaran/21.webp"
        ]
    }
];

// Fungsi untuk memindai achievementData dan memasukkannya ke memberData
function syncAchievementsToMembers() {
    memberData.forEach(member => {
        const memberNameLower = member.name.toLowerCase();
        
        // Hapus teks template/dummy khusus untuk siswa agar bersih
        if (member.role !== "Wali Kelas") {
            member.achievements = member.achievements.filter(ach => 
                ach !== "Membimbing angkatan 63 dengan penuh kesabaran"
            );
        }

        achievementData.forEach(ach => {
            // Ambil data owner, jika kosong anggap untuk seluruh kelas
            const ownerStr = (ach.owner || "Seluruh Anggota Kelas").toLowerCase();
            let isMatch = false;

            // Jika prestasinya ditujukan untuk seluruh kelas
            if (ownerStr.includes("seluruh anggota kelas")) {
                isMatch = true;
            } else {
                // Pecah string owner berdasarkan koma (,), simbol (&), atau kata "dan"
                const ownerFragments = ownerStr.split(/,|&|\bdan\b/).map(s => s.trim()).filter(s => s.length > 0);
                
                for (const fragment of ownerFragments) {
                    // Pecah lagi menjadi kata perkata (misal "Firman Arta" -> ["Firman", "Arta"])
                    const fragmentWords = fragment.split(' ').filter(w => w.length > 0);
                    
                    // Cek apakah SEMUA kata dari nama singkat ada di nama lengkap member
                    // Logika ini memastikan "Firman Arta" bisa cocok dengan "Firmansyah Arta Mirza"
                    const isFragmentMatch = fragmentWords.every(word => memberNameLower.includes(word));
                    
                    if (isFragmentMatch) {
                        isMatch = true;
                        break; // Cukup satu kecocokan nama, lanjut ke prestasi berikutnya
                    }
                }
            }

            // Jika anggota tersebut terkait dengan prestasi ini
            if (isMatch) {
                // Cek agar tidak ada duplikasi data jika prestasi sudah ditulis manual di memberData
                const alreadyExists = member.achievements.some(existingAch => 
                    existingAch.toLowerCase() === ach.title.toLowerCase()
                );
                
                if (!alreadyExists) {
                    member.achievements.push(ach.title); 
                    // Opsional: Kamu juga bisa menambahkan tahunnya dengan menggunakan `${ach.year} - ${ach.title}`
                }
            }
        });
    });
}

let membersSynced = false;
const renderedPages = {
    beranda: true,
    anggota: false,
    kegiatan: false,
    prestasi: false
};

let currentGalleryPhotos = [];
let currentViewerIndex = -1;
let galleryObserver = null;
const preloadedImages = new Set();
const AVATAR_FALLBACK_SVG = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="48" fill="#1c0838"/><circle cx="48" cy="37" r="15" fill="#7209B7"/><path d="M22 80c3-14 14-22 26-22s23 8 26 22" fill="#F72585"/></svg>'
);

function markImageLoaded(img) {
    if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(() => {
            img.classList.add('is-loaded');
        });
    } else {
        img.classList.add('is-loaded');
    }
}

function loadLazyImage(img) {
    const src = img.getAttribute('data-src');
    if (!src) return;
    img.removeAttribute('data-src');

    img.addEventListener('load', () => markImageLoaded(img), { once: true });
    img.addEventListener('error', () => {
        if (img.dataset.fallback === 'avatar') {
            img.src = AVATAR_FALLBACK_SVG;
        }
        img.classList.add('is-loaded');
    }, { once: true });

    img.src = src;
    if (img.complete && img.naturalWidth > 0) {
        markImageLoaded(img);
    }
}

function observeLazyImages(container, scrollRoot = null, immediateCount = 4) {
    const imgs = Array.from(container.querySelectorAll('img[data-src]'));
    if (imgs.length === 0) return null;

    imgs.slice(0, immediateCount).forEach((img) => {
        img.setAttribute('fetchpriority', 'high');
        loadLazyImage(img);
    });

    const remaining = imgs.slice(immediateCount);
    if (remaining.length === 0) return null;

    if (!('IntersectionObserver' in window)) {
        remaining.forEach(loadLazyImage);
        return null;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            loadLazyImage(entry.target);
            obs.unobserve(entry.target);
        });
    }, {
        root: scrollRoot,
        rootMargin: '250px 0px'
    });

    remaining.forEach((img) => {
        img.setAttribute('fetchpriority', 'low');
        observer.observe(img);
    });
    return observer;
}

function preloadImage(src) {
    if (!src || preloadedImages.has(src)) return;
    preloadedImages.add(src);
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
}

function updateAchievementCount() {
    const countEl = document.getElementById('achievementCount');
    if (countEl) {
        countEl.innerText = achievementData.length;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateAchievementCount();
    document.addEventListener('click', (event) => {
        const mobileMenu = document.getElementById('mobileMenu');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        if (
            mobileMenu &&
            !mobileMenu.classList.contains('hidden') &&
            !mobileMenu.contains(event.target) &&
            mobileMenuBtn &&
            !mobileMenuBtn.contains(event.target)
        ) {
            mobileMenu.classList.add('hidden');
        }
    });

    document.addEventListener('keydown', (event) => {
        const viewerModal = document.getElementById('imageViewerModal');
        const galleryModal = document.getElementById('galleryModal');
        const achModal = document.getElementById('achievementDetailModal');
        const memberModal = document.getElementById('memberDetailModal');

        if (!viewerModal.classList.contains('hidden')) {
            if (event.key === 'Escape') closeImageViewer();
            else if (event.key === 'ArrowLeft') navigateViewer(-1);
            else if (event.key === 'ArrowRight') navigateViewer(1);
            return;
        }

        if (event.key === 'Escape') {
            if (!achModal.classList.contains('hidden')) closeAchievementDetail();
            else if (!memberModal.classList.contains('hidden')) closeMemberDetail();
            else if (!galleryModal.classList.contains('hidden')) closeGallery();
        }
    });

    const viewerEl = document.getElementById('imageViewerModal');
    let touchStartX = 0;
    viewerEl.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    viewerEl.addEventListener('touchend', (e) => {
        if (currentGalleryPhotos.length <= 1) return;
        const deltaX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 45) {
            navigateViewer(deltaX < 0 ? 1 : -1);
        }
    }, { passive: true });
});

function ensurePageRendered(pageId) {
    if (renderedPages[pageId]) return;
    if (pageId === 'anggota') {
        if (!membersSynced) {
            syncAchievementsToMembers();
            membersSynced = true;
        }
        renderMembers();
    } else if (pageId === 'kegiatan') {
        renderKegiatan();
    } else if (pageId === 'prestasi') {
        renderAchievements();
    }
    renderedPages[pageId] = true;
}

function navigate(pageId) {
    ensurePageRendered(pageId);

    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.target === pageId);
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        const isActive = link.dataset.target === pageId;
        link.classList.toggle('bg-brand-accent/20', isActive);
        link.classList.toggle('text-brand-accent', isActive);
        link.classList.toggle('font-semibold', isActive);
        link.classList.toggle('text-gray-300', !isActive);
        link.classList.toggle('font-medium', !isActive);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('hidden');
}

function renderMembers() {
    const container = document.getElementById('membersContainer');
    container.innerHTML = memberData.map((member, index) => {
        const delay = Math.min(index * 0.025, 0.2);
        return `
        <div onclick="openMemberDetail(${index})" class="glass-panel card-optimized p-3.5 sm:p-5 md:p-6 rounded-2xl text-center group hover:bg-white/5 hover:border-brand-accent/50 transition-all duration-200 hover:-translate-y-1 animate-slide-up cursor-pointer flex flex-col items-center" style="animation-delay: ${delay}s">
            <div class="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full mx-auto mb-3 border-2 sm:border-4 border-brand-light/40 group-hover:border-brand-accent transition-colors img-placeholder overflow-hidden shrink-0">
                <img data-src="${member.avatar}" data-fallback="avatar" alt="${member.name}" width="96" height="96" loading="lazy" decoding="async" class="lazy-img w-full h-full object-cover">
            </div>
            <h3 class="text-sm sm:text-base md:text-lg font-bold text-white leading-snug line-clamp-2">${member.name}</h3>
            <p class="text-brand-accent font-medium text-xs sm:text-sm mt-1">${member.role}</p>
        </div>
    `}).join('');
    observeLazyImages(container, null, 8);
}

function renderKegiatan() {
    const container = document.getElementById('kegiatanContainer');
    container.innerHTML = kegiatanData.map((item, index) => {
        const delay = Math.min(index * 0.03, 0.2);
        return `
        <div class="glass-panel card-optimized rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-brand-accent/50 transition-all duration-200 group animate-slide-up flex flex-col h-full" style="animation-delay: ${delay}s">
            <div onclick="openGallery(${index})" class="relative aspect-[16/10] w-full overflow-hidden shrink-0 img-placeholder cursor-pointer">
                <img data-src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" class="lazy-img w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                <div class="absolute inset-0 bg-[#130428]/35 pointer-events-none"></div>
                <div class="absolute bottom-3 left-3 right-3 flex justify-between items-center gap-2 z-10">
                    <span class="bg-[#130428]/90 text-white text-[11px] sm:text-xs px-2.5 py-1 rounded-full border border-brand-accent/40 truncate max-w-[70%]">
                        <i class="far fa-calendar-alt mr-1.5 text-brand-accent"></i>${item.date}
                    </span>
                    <div class="bg-[#130428]/90 text-white text-[11px] sm:text-xs px-2.5 py-1 rounded-full border border-white/15 flex items-center gap-1.5 shrink-0">
                        <i class="fas fa-images text-brand-soft"></i> ${item.photos.length}
                    </div>
                </div>
            </div>
            <div class="p-4 sm:p-5 flex flex-col flex-grow">
                <h3 class="text-base sm:text-lg md:text-xl font-bold text-white mb-2 line-clamp-2 leading-snug">${item.title}</h3>
                <p class="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">${item.shortInfo}</p>
                <button onclick="openGallery(${index})" class="w-full mt-auto bg-brand-accent/15 hover:bg-brand-accent border border-brand-accent/40 hover:border-brand-accent text-white py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors flex justify-center items-center gap-2">
                    Lihat Full Album <i class="fas fa-images text-xs"></i>
                </button>
            </div>
        </div>
    `}).join('');
    observeLazyImages(container, null, 6);
}

function openGallery(index) {
    const data = kegiatanData[index];
    const modal = document.getElementById('galleryModal');
    const mainContent = document.querySelector('main');
    const nav = document.querySelector('nav');
    const photosContainer = document.getElementById('galleryPhotos');
    const scrollContainer = photosContainer.parentElement;
    
    document.getElementById('galleryTitle').innerText = data.title;
    document.getElementById('galleryDate').innerHTML = `<i class="far fa-calendar-alt mr-1.5"></i>${data.date}`;
    document.getElementById('galleryCount').innerHTML = `<i class="fas fa-images mr-1"></i>${data.photos.length} Foto`;
    
    if (galleryObserver) {
        galleryObserver.disconnect();
        galleryObserver = null;
    }

    scrollContainer.scrollTop = 0;
    photosContainer.innerHTML = data.photos.map((photo, i) => `
        <div onclick="openImageViewer('${photo}', ${index}, ${i})" class="aspect-[4/3] rounded-xl overflow-hidden img-placeholder border border-white/15 hover:border-brand-accent transition-colors cursor-zoom-in group relative">
            <img data-src="${photo}" alt="Dokumentasi ${i+1}" loading="lazy" decoding="async" class="lazy-img w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
            <div class="hidden sm:flex absolute bottom-2 right-2 w-7 h-7 rounded-full bg-[#130428]/80 text-white items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-white/15">
                <i class="fas fa-expand-alt text-[11px]"></i>
            </div>
        </div>
    `).join('');

    mainContent.classList.add('opacity-0', 'pointer-events-none');
    nav.classList.add('-translate-y-full');
    
    modal.classList.remove('hidden');
    requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
        galleryObserver = observeLazyImages(photosContainer, scrollContainer, 8);
    });
    
    document.body.style.overflow = 'hidden';
}

function closeGallery() {
    const modal = document.getElementById('galleryModal');
    const mainContent = document.querySelector('main');
    const nav = document.querySelector('nav');
    
    if (galleryObserver) {
        galleryObserver.disconnect();
        galleryObserver = null;
    }

    modal.classList.add('opacity-0');
    mainContent.classList.remove('opacity-0', 'pointer-events-none');
    nav.classList.remove('-translate-y-full');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        document.getElementById('galleryPhotos').innerHTML = '';
        document.body.style.overflow = 'auto'; 
    }, 200); 
}

// LOGIKA IMAGE VIEWER
function updateViewerControls() {
    const prevBtn = document.getElementById('viewerPrevBtn');
    const nextBtn = document.getElementById('viewerNextBtn');
    const counter = document.getElementById('viewerCounter');
    const hasAlbum = currentGalleryPhotos.length > 1 && currentViewerIndex >= 0;

    prevBtn.classList.toggle('hidden', !hasAlbum);
    prevBtn.classList.toggle('flex', hasAlbum);
    nextBtn.classList.toggle('hidden', !hasAlbum);
    nextBtn.classList.toggle('flex', hasAlbum);
    counter.classList.toggle('hidden', !hasAlbum);

    if (hasAlbum) {
        counter.innerText = `${currentViewerIndex + 1} / ${currentGalleryPhotos.length}`;
    }
}

function showViewerImage(imageSrc) {
    const img = document.getElementById('viewerImage');
    const loader = document.getElementById('viewerLoader');

    loader.classList.remove('hidden');
    img.style.opacity = '0';

    const finishLoad = () => {
        if (img.getAttribute('src') !== imageSrc) return;
        loader.classList.add('hidden');
        img.style.opacity = '1';
    };

    img.onload = () => {
        if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).finally(finishLoad);
        } else {
            finishLoad();
        }
    };
    img.onerror = finishLoad;
    img.src = imageSrc;

    if (img.complete && img.naturalWidth > 0) {
        finishLoad();
    }

    if (currentGalleryPhotos.length > 1 && currentViewerIndex >= 0) {
        const nextIdx = (currentViewerIndex + 1) % currentGalleryPhotos.length;
        const prevIdx = (currentViewerIndex - 1 + currentGalleryPhotos.length) % currentGalleryPhotos.length;
        preloadImage(currentGalleryPhotos[nextIdx]);
        preloadImage(currentGalleryPhotos[prevIdx]);
    }
}

function openImageViewer(imageSrc, galleryIndex = -1, photoIndex = -1) {
    const modal = document.getElementById('imageViewerModal');
    const content = document.getElementById('imageViewerContent');

    if (galleryIndex >= 0 && kegiatanData[galleryIndex]) {
        currentGalleryPhotos = kegiatanData[galleryIndex].photos;
        currentViewerIndex = photoIndex >= 0 ? photoIndex : 0;
    } else {
        currentGalleryPhotos = [];
        currentViewerIndex = -1;
    }
    
    updateViewerControls();
    showViewerImage(imageSrc);
    modal.classList.remove('hidden');
    
    requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-95');
    });
}

function navigateViewer(step) {
    if (currentGalleryPhotos.length <= 1) return;
    currentViewerIndex = (currentViewerIndex + step + currentGalleryPhotos.length) % currentGalleryPhotos.length;
    updateViewerControls();
    showViewerImage(currentGalleryPhotos[currentViewerIndex]);
}

function closeImageViewer() {
    const modal = document.getElementById('imageViewerModal');
    const content = document.getElementById('imageViewerContent');
    
    modal.classList.add('opacity-0');
    content.classList.add('scale-95');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        document.getElementById('viewerImage').src = '';
        document.getElementById('viewerLoader').classList.add('hidden');
        currentGalleryPhotos = [];
        currentViewerIndex = -1;
    }, 200);
}

function renderAchievements() {
    updateAchievementCount();
    const container = document.getElementById('achievementsContainer');
    container.innerHTML = achievementData.map((ach, index) => {
        const delay = Math.min(index * 0.025, 0.2);
        let visualHTML = ach.image && ach.image.trim() !== ""
             ? `<div onclick="event.stopPropagation(); openImageViewer('${ach.image}')" class="w-full md:w-48 h-44 sm:h-40 md:h-32 shrink-0 rounded-xl overflow-hidden border border-white/20 group cursor-zoom-in relative z-10 img-placeholder">
                  <img data-src="${ach.image}" alt="${ach.title}" loading="lazy" decoding="async" class="lazy-img w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
              </div>`
             : `<div class="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <i class="fas ${ach.icon || 'fa-trophy'} text-2xl sm:text-3xl ${ach.color || 'text-brand-accent'}"></i>
              </div>`;
              
        // Menentukan fallback jika owner kosong
        const ownerName = ach.owner || "Seluruh Anggota Kelas";

        return `
        <div onclick="openAchievementDetail(${index})" class="glass-panel card-optimized p-4 sm:p-6 rounded-2xl flex flex-col md:flex-row gap-4 sm:gap-6 items-start md:items-center hover:bg-white/5 hover:border-brand-accent/50 transition-colors animate-slide-up relative overflow-hidden cursor-pointer" style="animation-delay: ${delay}s">
            ${visualHTML}
            <div class="flex-grow min-w-0">
                <div class="text-xs sm:text-sm text-brand-soft mb-2 font-semibold border border-brand-soft/30 px-3 py-0.5 rounded-full inline-block">Tahun ${ach.year}</div>
                <h3 class="text-lg sm:text-xl md:text-2xl font-bold text-white mt-1 leading-snug">${ach.title}</h3>
                
                <!-- Nama Pemilik Prestasi Ditambahkan Di Sini -->
                <div class="text-brand-accent text-xs sm:text-sm font-medium mt-1.5 mb-2">
                    <i class="fas fa-user-circle mr-1.5"></i>${ownerName}
                </div>

                <p class="text-gray-300 mt-1 text-xs sm:text-sm md:text-base leading-relaxed line-clamp-2">${ach.desc}</p>
                <span class="text-brand-accent text-xs mt-2.5 inline-block font-medium">Klik untuk detail <i class="fas fa-arrow-right ml-1"></i></span>
            </div>
        </div>
        `;
    }).join('');
    observeLazyImages(container, null, 5);
}

let toastTimeout;
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMessage').innerText = message;
    toast.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
    
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
    }, 3000);
}

// --- LOGIKA MODAL DETAIL PRESTASI ---
function openAchievementDetail(index) {
    const data = achievementData[index];
    const modal = document.getElementById('achievementDetailModal');
    const content = document.getElementById('achievementDetailContent');

    // Injeksi Data
    document.getElementById('achievementDetailTitle').innerText = data.title;
    document.getElementById('achievementDetailDate').innerText = data.exactDate || `Tahun ${data.year}`;
    document.getElementById('achievementDetailDesc').innerText = data.desc;
    document.getElementById('achievementDetailOwner').innerText = data.owner || "Seluruh Anggota Kelas";

    const iconContainer = document.getElementById('achievementDetailIcon');
    
   // Logika Pemisahan Gambar dan Icon
    if(data.image && data.image.trim() !== "") {
        // Mode Gambar: Lebar penuh, tinggi maksimum, bingkai membulat, dan bisa diklik untuk fullscreen
        iconContainer.innerHTML = `<img src="${data.image}" onclick="openImageViewer('${data.image}')" class="w-full max-h-56 object-cover rounded-xl shadow-lg border border-white/10 cursor-zoom-in hover:opacity-80 transition-opacity">`;
        iconContainer.className = "w-full mx-auto mb-6";
    } else {
        // Mode Icon: Tetap bulat kecil (rounded-full) seperti semula
        iconContainer.innerHTML = `<i class="fas ${data.icon || 'fa-trophy'} text-3xl ${data.color || 'text-brand-accent'}"></i>`;
        iconContainer.className = "w-16 h-16 mx-auto rounded-full bg-white/10 flex items-center justify-center border border-white/20 mb-4";
    }

    // Tampilkan Modal
    content.scrollTop = 0;
    modal.classList.remove('hidden');
    requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-95');
    });
    document.body.style.overflow = 'hidden';
}

function closeAchievementDetail() {
    const modal = document.getElementById('achievementDetailModal');
    const content = document.getElementById('achievementDetailContent');
    
    modal.classList.add('opacity-0');
    content.classList.add('scale-95');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 200);
}

// --- LOGIKA MODAL DETAIL ANGGOTA ---
function openMemberDetail(index) {
    const data = memberData[index];
    const modal = document.getElementById('memberDetailModal');
    const content = document.getElementById('memberDetailContent');
    
    // Injeksi Data
    const detailAvatar = document.getElementById('memberDetailAvatar');
    detailAvatar.onerror = () => {
        detailAvatar.onerror = null;
        detailAvatar.src = AVATAR_FALLBACK_SVG;
    };
    detailAvatar.src = data.avatar;
    document.getElementById('memberDetailName').innerText = data.name;
    document.getElementById('memberDetailRole').innerText = data.role;
    document.getElementById('memberDetailAbsen').innerText = data.absen || "-";
    
    // Render daftar prestasi anggota
    const achContainer = document.getElementById('memberDetailAchievements');
    if (data.achievements && data.achievements.length > 0) {
        achContainer.innerHTML = data.achievements.map(ach => {
            
            // Logika deteksi kata immortal
            const isImmortal = ach.toLowerCase().includes('immortal') || ach.toLowerCase().includes('imortal');
            
            // Elemen gambar badge logo immortal (Ganti path src sesuai nama file logomu)
            const badgeImage = isImmortal 
                ? `<img src="data/asset/imo.png" alt="Immortal" class="w-10 h-10 absolute -top-4 -right-3 drop-shadow-[0_0_8px_rgba(255,0,0,0.8)] z-10 hover:scale-110 transition-transform">` 
                : '';

            // Styling dinamis: Jika immortal, kotak jadi merah & ber-glow
            const liClass = isImmortal 
                ? `relative flex items-start gap-2 bg-red-900/20 p-3 rounded-lg border border-red-500 shadow-[0_0_15px_rgba(255,0,0,0.2)] mt-3 mb-1`
                : `flex items-start gap-2 bg-white/5 p-2 rounded-lg border border-white/10`;
            
            // Icon dinamis: Jika immortal ganti icon api merah
            const iconClass = isImmortal 
                ? `fas fa-fire text-red-500 mt-0.5 text-sm shrink-0` 
                : `fas fa-check-circle text-brand-light mt-1 text-xs shrink-0`;
                
            // Teks dinamis: Jika immortal teks jadi merah dan bold
            const textClass = isImmortal
                ? `text-red-400 font-bold`
                : ``;

            return `
            <li class="${liClass}">
                ${badgeImage}
                <i class="${iconClass}"></i> 
                <span class="${textClass}">${ach}</span>
            </li>`;
        }).join('');
    } else {
        achContainer.innerHTML = `<li class="text-gray-500 italic text-center py-2">Belum ada data prestasi spesifik.</li>`;
    }

    // Tampilkan Modal
    content.scrollTop = 0;
    modal.classList.remove('hidden');
    requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-95');
    });
    document.body.style.overflow = 'hidden';
}

function closeMemberDetail() {
    const modal = document.getElementById('memberDetailModal');
    const content = document.getElementById('memberDetailContent');
    
    modal.classList.add('opacity-0');
    content.classList.add('scale-95');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 200);
}