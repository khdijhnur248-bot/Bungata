/* ============================================================
   BUNGATA — Flower Dataset
   Each entry carries botanical + cultural info for Sulawesi Selatan.
   Exposed on window.BungataData
   ============================================================ */
(function (global) {
  'use strict';

  var FLOWERS = [
    {
      id: 'lotus', name: 'Teratai Sulsel', latin: 'Nelumbo nucifera', svg: 'lotus',
      family: 'Nelumbonaceae', habitat: 'Rawa & kolam dangkal pesisir', color: 'Pink, Putih', bloom: 'Sepanjang tahun',
      height: 'Hingga 1,5 m di atas air', origin: 'Asia Tenggara, menyebar di Sulsel',
      cats: ['ornamental', 'tradisional'], bg: 1,
      desc: 'Teratai adalah simbol kesucian yang mekar dari lumpur. Di Sulawesi Selatan, bunga ini tumbuh subur di kolam-kolam tradisional dan rawa pesisir, menjulang elegan di atas permukaan air.',
      habitat_long: 'Teratai menyukai perairan dangkal yang tenang dengan dasar lumpur subur. Di Makassar dan sekitarnya, ia mudah dijumpai di kolam rumah, taman kota, dan rawa payau dekat pesisir.',
      culture: 'Bunga teratai menjadi motif favorit batik pesisir Makassar. Bentuknya yang simetris melambangkan keseimbangan hidup. Dalam tradisi lokal, teratai kerap dijadikan hiasan altar dan sesaji.',
      use: 'Akar muda (rennes) dikonsumsi sebagai sayuran; biji dimakan segar; bunga kering untuk teh herbal. Ekstrak teratai juga dipakai dalam jamu penenang.'
    },
    {
      id: 'jasmine', name: 'Melati', latin: 'Jasminum sambac', svg: 'jasmine',
      family: 'Oleaceae', habitat: 'Pekarangan & taman rumah', color: 'Putih', bloom: 'Malam – subuh',
      height: '1–3 m (perdu merambat)', origin: 'Asia Selatan & Tenggara',
      cats: ['ornamental', 'tradisional', 'aroma'], bg: 2,
      desc: 'Melati adalah bunga nasional Indonesia yang harum mewangi di malam hari. Di Sulsel, melati ditanam di pekarangan dan dijadikan bunga adat untuk berbagai upacara.',
      habitat_long: 'Tumbuh baik di dataran rendah beriklim tropis dengan cahaya matahari penuh namun toleran naungan. Tanah gembur dan drainase baik menjadi syarat utama.',
      culture: 'Melati melambangkan kesucian dan kerendahan hati. Dalam adat Bugis-Makassar, melati dirangkai menjadi gollong — hiasan kepala pengantin perempuan. Aromanya dipercaya menenangkan jiwa.',
      use: 'Bunga dipakai untuk teh melati, minyak atsiri, dan jamu. Daunnya yang ditumbuk dipakai untuk mengobati sakit payudara dan luka ringan.'
    },
    {
      id: 'hibiscus', name: 'Kembang Sepatu', latin: 'Hibiscus rosa-sinensis', svg: 'hibiscus',
      family: 'Malvaceae', habitat: 'Taman, pagar, & tepi jalan', color: 'Merah, Pink, Kuning', bloom: 'Pagi – sore',
      height: '2–4 m (perdu)', origin: 'Asia Tropis',
      cats: ['ornamental', 'tradisional'], bg: 3,
      desc: 'Kembang sepatu adalah perdu hias yang paling akrab di taman rumah Sulsel. Mahkota besarnya berwarna merah menyala, kontras dengan putik kuning di tengahnya.',
      habitat_long: 'Menyukai cahaya penuh dan tanah subur. Tahan panas pesisir, sehingga sering ditanam sebagai pagar hidup di sepanjang jalan Makassar.',
      culture: 'Bunga ini kerap muncul dalam motif batik dan ukiran kayu tradisional. Anak-anak dahulu memainkan kelopaknya sebagai "lendir" alami saat bermain.',
      use: 'Kelopak dikeringkan untuk teh yang dipercaya menurunkan tekanan darah. Daun muda ditumbuk untuk mempercepat penyembuhan luka dan sebagai shampoo alami.'
    },
    {
      id: 'orchid', name: 'Anggrek Bulan', latin: 'Phalaenopsis amabilis', svg: 'orchid',
      family: 'Orchidaceae', habitat: 'Hutan hujan & ditanam sebagai hiasan', color: 'Putih, Ungu', bloom: 'Musim peralihan',
      height: 'Epifit pada pohon', origin: 'Asia Tenggara',
      cats: ['endemik', 'ornamental'], bg: 4,
      desc: 'Anggrek bulan adalah salah satu bunga puspa pesona Indonesia. Bentuknya anggun dengan kelopak putih lebar menyerupai sayap kupu-kupu yang sedang mekar.',
      habitat_long: 'Sebagai anggrek epifit, ia tumbuh menempel pada batang pohon di hutan tropis dataran rendah. Di Sulsel, ia dibudidayakan di bawah naungan paranet.',
      culture: 'Anggrek melambangkan kemewahan dan keanggunan. Di Sulsel, anggrek menjadi hadiah istimewa dan dekorasi dalam pesta adat Bugis.',
      use: 'Sebagian besar dimanfaatkan sebagai tanaman hias. Beberapa jenis anggrek lokal digunakan dalam ramuan tradisional untuk kesehatan kulit.'
    },
    {
      id: 'frangipani', name: 'Kamboja', latin: 'Plumeria alba', svg: 'frangipani',
      family: 'Apocynaceae', habitat: 'Taman & halaman rumah', color: 'Putih, Kuning, Pink', bloom: 'Sepanjang tahun',
      height: 'Pohon kecil 3–8 m', origin: 'Amerika Tengah, kini naturalisasi',
      cats: ['ornamental', 'aroma', 'tradisional'], bg: 5,
      desc: 'Kamboja adalah pohon kecil dengan bunga lima helai yang beraroma manis di malam hari. Daunnya rontok saat kemarau, sehingga bunganya tampak lebih menonjol.',
      habitat_long: 'Tahan kekeringan dan tumbuh baik di tanah berpasir pesisir. Sering ditanam di halaman rumah, makam, dan taman di seluruh Sulsel.',
      culture: 'Kamboja sering diasosiasikan dengan makam dan dunia spiritual, namun juga menjadi motif hias populer. Aromanya manis dan menenangkan.',
      use: 'Bunga direbus untuk teh penenang. Getahnya dipakai dalam bahan ramuan tradisional untuk kutil dan jamur kulit, namun harus digunakan dengan hati-hati.'
    },
    {
      id: 'bougainvillea', name: 'Bugenvil', latin: 'Bougainvillea spectabilis', svg: 'bougainvillea',
      family: 'Nyctaginaceae', habitat: 'Pagar, pergola, & taman kota', color: 'Magenta, Oranye, Putih', bloom: 'Sepanjang tahun',
      height: 'Perdu memanjat hingga 5 m', origin: 'Amerika Selatan',
      cats: ['ornamental', 'liar'], bg: 6,
      desc: 'Bugenvil adalah perdu memanjat yang mekar lebat sepanjang tahun. Bagian berwarna mencolok sebenarnya adalah braktea, bukan kelopak sejati — sebuah tipuan optik alam.',
      habitat_long: 'Sangat tahan panas dan kekeringan, ideal untuk iklim pesisir Sulsel. Sering ditemukan memanjat pagar dan pergola di sepanjang jalan Makassar.',
      culture: 'Bugenvil memberikan identitas warna cerah pada kota-kota pesisir. Karena warnanya yang kuat, ia menjadi inspirasi palet batik pesisir yang ekspresif.',
      use: 'Sebagian besar sebagai tanaman hias lanskap. Brakteanya yang berwarna terkadang dipakai untuk mewarnai kerajinan kertas alami.'
    },
    {
      id: 'rose', name: 'Mawar', latin: 'Rosa hybrida', svg: 'rose',
      family: 'Rosaceae', habitat: 'Taman & kebun dataran tinggi', color: 'Merah, Pink, Putih', bloom: 'Musim kemarau',
      height: 'Perdu 1–2,5 m', origin: 'Asia, kini banyak hibrida',
      cats: ['ornamental', 'aroma', 'tradisional'], bg: 1,
      desc: 'Mawar adalah ratu bunga yang melambangkan cinta dan keanggunan. Ditanam di kebun dataran tinggi Sulsel seperti Malino, mawar hadir dalam berbagai warna dan aroma.',
      habitat_long: 'Lebih cocok di dataran tinggi beriklim sejuk seperti Malino, Lembang Jaya, dan Buki. Membutuhkan drainase baik dan penyinaran penuh.',
      culture: 'Mawar kerap dijadikan hadiah simbolik dalam perayaan. Dalam tradisi Sulsel, rangkaian mawar menghias pelaminan dan acara syukuran.',
      use: 'Bunga diolah menjadi minyak mawar, air mawar, dan teh. Dalam jamu, mawar dipakai untuk menenangkan dan menjaga kesehatan kulit.'
    },
    {
      id: 'sunflower', name: 'Bunga Matahari', latin: 'Helianthus annuus', svg: 'sunflower',
      family: 'Asteraceae', habitat: 'Ladang & taman terbuka', color: 'Kuning, Oranye', bloom: 'Musim kemarau',
      height: '1–3 m', origin: 'Amerika Utara',
      cats: ['ornamental', 'liar'], bg: 3,
      desc: 'Bunga matahari dengan mahkota kuning bercahaya selalu menghadap matahari — heliotropisme yang menjadi asal namanya. Ia adalah simbol keceriaan dan optimisme.',
      habitat_long: 'Tumbuh di area terbuka dengan sinar matahari penuh. Di Sulsel, ia ditanam di ladang dan taman dataran rendah maupun tinggi.',
      culture: 'Bunga matahari sering dijadikan simbol semangat dan harapan. Bentuknya yang bundar bersinar menjadi ornamen favorit dalam desain modern.',
      use: 'Bijinya dikonsumsi sebagai camilan dan sumber minyak goreng. Kelopak kadang dijadikan pewarna alami kuning untuk kain dan makanan.'
    },
    {
      id: 'ylang', name: 'Kenanga', latin: 'Cananga odorata', svg: 'ylang',
      family: 'Annonaceae', habitat: 'Pekarangan & hutan sekunder', color: 'Kuning hijau', bloom: 'Sepanjang tahun',
      height: 'Pohon 12–20 m', origin: 'Asia Tenggara',
      cats: ['aroma', 'tradisional', 'liar'], bg: 2,
      desc: 'Kenanga adalah pohon besar dengan bunga kuning hijau beraroma sangat kuat. Aromanya menjadi bahan dasar minyak kenanga terkenal dunia.',
      habitat_long: 'Tumbuh liar di hutan sekunder dan ditanam di pekarangan desa. Sangat cocok dengan iklim tropis Sulsel, terutama di daerah pedesaan.',
      culture: 'Kenanga adalah salah satu bunga puspa pesona nasional Indonesia. Di Sulsel, ia menjadi bunga adat untuk sesaji dan rangkaian upacara.',
      use: 'Minyak atsiri kenanga diekstrak untuk parfum mewah dunia. Bunga dipakai dalam jamu untuk sakit kepala dan sebagai penenang.'
    },
    {
      id: 'roselle', name: 'Rosella', latin: 'Hibiscus sabdariffa', svg: 'roselle',
      family: 'Malvaceae', habitat: 'Ladang & kebun rumah', color: 'Merah tua', bloom: 'Musim kemarau',
      height: 'Perdu 1–2,5 m', origin: 'Afrika Barat',
      cats: ['tradisional', 'aroma', 'liar'], bg: 6,
      desc: 'Rosella dikenal melalui kelopak merah tuanya yang menghasilkan minuman merah segar. Ia kaya antioksidan dan menjadi favorit jamu Sulsel.',
      habitat_long: 'Tumbuh baik di daerah tropis dengan tanah subur dan drainase baik. Di Sulsel, rosella ditanam di kebun rumah dan ladang kecil.',
      culture: 'Teh rosella menjadi minuman khas yang menyegarkan, dijual di pasar tradisional Makassar. Warnanya merah menyala melambangkan kesehatan dan kebugaran.',
      use: 'Kelopak dikeringkan untuk teh yang menurunkan tekanan darah dan kolesterol. Daun muda dimasak sebagai sayuran.'
    },
    {
      id: 'telang', name: 'Bunga Telang', latin: 'Clitoria ternatea', svg: 'telang',
      family: 'Fabaceae', habitat: 'Tegalan & pagar', color: 'Biru ungu', bloom: 'Sepanjang tahun',
      height: 'Liana merambat', origin: 'Asia Tenggara',
      cats: ['tradisional', 'liar', 'aroma'], bg: 4,
      desc: 'Bunga telang biru ungu yang mencolok dikenal sebagai pewarna makanan alami biru. Ia juga menjadi obat tradisional populer di Sulsel.',
      habitat_long: 'Tumbuh liar di tegalan dan merambat di pagar. Tahan kekeringan dan mudah berkembang biak di iklim Sulsel.',
      culture: 'Bunga telang adalah pewarna alami untuk kue tradisional dan nasi. Warnanya berubah menjadi ungu saat ditetesi jeruk nipis — trik yang dipakai dalam kuliner tradisional.',
      use: 'Teh bunga telang dipercaya meningkatkan daya ingat dan kesehatan mata. Dalam jamu, ia juga dipakai sebagai anti-inflamasi.'
    },
    {
      id: 'torch', name: 'Kecombrang', latin: 'Etlingera elatior', svg: 'torch',
      family: 'Zingiberaceae', habitat: 'Hutan sekunder & tepi sungai', color: 'Merah, Pink', bloom: 'Sepanjang tahun',
      height: '2–5 m', origin: 'Asia Tenggara',
      cats: ['endemik', 'tradisional', 'aroma'], bg: 5,
      desc: 'Kecombrang atau bunga torch ginger tumbuh tegak seperti obor merah menyala. Ia adalah salah satu bunga hias sekaligus bumbu dapur khas Asia Tenggara.',
      habitat_long: 'Tumbuh di tanah lembap, teduh, dekat sungai atau hutan sekunder dataran rendah. Di Sulsel, dibudidayakan di kebun yang teduh.',
      culture: 'Buah dan tunas kecombrang adalah bumbu wajib dalam masakan Sulsel — terutama untuk kuah coto Makassar dan pallubasa. Tanpa kecombrang, rasa khasnya hilang.',
      use: 'Tunas dan buah muda dimasak sebagai bumbu. Bunga dipakai sebagai hiasan. Ekstraknya dipercaya memiliki sifat antibakteri.'
    }
  ];

  global.BungataData = { FLOWERS: FLOWERS };
})(window);
