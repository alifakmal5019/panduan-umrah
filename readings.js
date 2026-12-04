const sources = {
  th: ["Tabung Haji · Cara mengerjakan umrah", "https://www.tabunghaji.gov.my/sites/default/kah/NOTA%20KAH%201446H%20_%20M7_compressed_0.pdf#page=15"],
  niat: ["Tabung Haji · Lafaz niat umrah", "https://assets.tabunghaji.gov.my/uploads/Nota_M7_1447_H_FULL_small_75f349cba4.pdf#page=17"],
  syarat: ["Mufti Wilayah Persekutuan · Niat umrah bersyarat", "https://muftiwp.gov.my/index.php?Itemid=424&catid=87&id=4194&lang=ms&option=com_content&view=article"],
  tawaf: ["Tabung Haji · Hukum niat tawaf", "https://assets.tabunghaji.gov.my/uploads/Nota_M3_1447_H_FULL_small_6c03397aae.pdf#page=25"],
  talbiah: ["Sahih al-Bukhari 1549 · Talbiah", "https://sunnah.com/bukhari:1549"],
  takbir: ["Sahih al-Bukhari 1613 · Takbir ketika tawaf", "https://sunnah.com/bukhari:1613"],
  rabbana: ["Sunan Abi Dawud 1892 · Doa antara dua rukun", "https://sunnah.com/abudawud:1892"],
  jabir: ["Sahih Muslim 1218a · Tawaf, solat dan sa’i", "https://sunnah.com/muslim:1218a"],
  q125: ["Al-Baqarah 2:125", "https://quran.com/2/125"],
  q158: ["Al-Baqarah 2:158", "https://quran.com/2/158"],
  q127: ["Al-Baqarah 2:127", "https://quran.com/2/127"],
  q109: ["Al-Kafirun", "https://quran.com/109"],
  q112: ["Al-Ikhlas", "https://quran.com/112"],
  q1: ["Al-Fatihah", "https://quran.com/1"],
  jawhar: ["JAWHAR · Manual Manasik, halaman 30–31", "https://e-penerbitan.jawhar.gov.my/ManualPengurusan/Haji-Dan-Umrah/MP-Manasik-Haji-Ifrad.pdf#page=30"],
  mufti: ["Mufti Wilayah Persekutuan · Tahallul", "https://muftiwp.gov.my/ms/artikel/bayan-li-al-haj/703-bayan-li-al-haj-siri-22-tahallul-dengan-mencabut-rambut-tanpa-menggunakan-gunting-atau-pencukur"],
  bebas: ["Rujukan · Doa mengikut pusingan", "https://islamqa.info/en/answers/109174/"],
  nusuk: ["Nusuk · Umrah Journey", "https://umrah.nusuk.sa/Journey"]
};

const lafazNiat = "نَوَيْتُ الْعُمْرَةَ وَأَحْرَمْتُ بِهَا لِلَّهِ تَعَالَى";
const rumiNiat = "Nawaitul-‘umrata wa aḥramtu bihā lillāhi ta‘ālā";
const maksudNiat = "Sahaja aku mengerjakan umrah dan aku berihram dengannya kerana Allah Taala.";
const niatUmrah = ["Niat umrah", "Contoh lafaz", lafazNiat, rumiNiat + ".", maksudNiat, "niat",
  "Berniat dalam hati untuk mengerjakan umrah ketika memasuki ihram. Lafaz ini membantu menghadirkan niat."];
const niatBersyarat = ["Niat umrah bersyarat", "Jika ada keperluan", lafazNiat + "، فَإِنْ حَبَسَنِي حَابِسٌ فَتَحَلَّلْتُ",
  rumiNiat + ", fa in ḥabasanī ḥābisun fataḥallaltu.",
  maksudNiat + " Sekiranya aku terhalang oleh halangan syarak, maka aku bertahallul.", "syarat",
  "Sertakan syarat yang sesuai ketika mula berniat ihram. Contohnya, jika haid dijangka berterusan hingga tarikh pulang dan menghalang tawaf. Jika halangan itu berlaku, semak dengan mutawwif sebelum bertahallul. Larangan ihram perlu dijaga sehingga tahallul."];
const niatRingkas = ["Lafaz ringkas niat umrah", "Panduan niat", "لَبَّيْكَ اللَّهُمَّ عُمْرَةً",
  "Labbaikallāhumma ‘umrah.", "Aku menyahut panggilan-Mu, ya Allah, untuk mengerjakan umrah.", "th",
  "Niatkan dalam hati untuk mengerjakan umrah kerana Allah. Lafaz ini boleh membantu menghadirkan niat."];
const talbiah = ["Talbiah", "Sunat", "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
  "Labbaikallāhumma labbaik. Labbaika lā syarīka laka labbaik. Innal-ḥamda wan-ni‘mata laka wal-mulk. Lā syarīka lak.",
  "Aku menyahut panggilan-Mu, ya Allah. Tiada sekutu bagi-Mu. Segala pujian, nikmat dan kekuasaan milik-Mu. Tiada sekutu bagi-Mu.", "talbiah"];
const rabbana = ["Rabbana atina", "Doa sunat", "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
  "Rabbanā ātinā fid-dunyā ḥasanah, wa fil-ākhirati ḥasanah, wa qinā ‘adhāban-nār.",
  "Wahai Tuhan kami, kurniakanlah kebaikan di dunia dan di akhirat, dan peliharalah kami daripada azab neraka.", "rabbana",
  "Dibaca antara Rukun Yamani dan Hajar Aswad. Doa ini juga terdapat dalam Al-Baqarah 2:201."];
const accept = ["Doa memohon penerimaan", "Doa pilihan", "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ",
  "Rabbanā taqabbal minnā, innaka antas-samī‘ul-‘alīm.",
  "Wahai Tuhan kami, terimalah daripada kami. Engkaulah Yang Maha Mendengar lagi Maha Mengetahui.", "q127", "Petikan daripada Al-Baqarah 2:127."];
const dhikr = ["Zikir di Safa dan Marwah", "Sunat", "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ",
  "Lā ilāha illallāhu waḥdahu lā syarīka lah. Lahul-mulku wa lahul-ḥamdu wa huwa ‘alā kulli syai’in qadīr. Lā ilāha illallāhu waḥdah. Anjaza wa‘dah, wa naṣara ‘abdah, wa hazamal-aḥzāba waḥdah.",
  "Tiada Tuhan selain Allah, Yang Maha Esa, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan pujian, dan Dia berkuasa atas segala sesuatu. Tiada Tuhan selain Allah Yang Maha Esa. Dia menepati janji-Nya, menolong hamba-Nya dan mengalahkan tentera bersekutu dengan sendiri-Nya.", "jabir",
  "Menghadap kiblat jika dapat, bertakbir dan baca zikir ini tiga kali, dengan doa peribadi di sela bacaan."];
const noFixedDua = "Anda boleh berdoa dalam bahasa sendiri, berzikir atau membaca al-Quran. Tiada doa khusus yang diwajibkan bagi setiap pusingan atau perjalanan.";

const steps = [
  {
    id: "ihram", label: "Ihram", subtitle: "Niat di miqat", title: "Niat ihram",
    intro: "Bersedia sebelum miqat. Niat di miqat atau sebelumnya, kemudian bertalbiah.",
    next: "Tandakan sudah berniat",
    before: ["Pakai pakaian ihram sebelum miqat. Mandi sunat dan solat sunat ihram jika berkesempatan. Jika menaiki pesawat yang melintasi miqat, bersedia lebih awal dan ikut pengumuman miqat serta panduan mutawwif.", niatUmrah, niatBersyarat, niatRingkas],
    during: ["Ulangi talbiah selepas berniat sehingga hendak memulakan tawaf. Jaga larangan ihram selepas niat.", talbiah],
    after: ["Apabila bersedia untuk memulakan tawaf, akhiri talbiah dan pergi ke jajaran Hajar Aswad."]
  },
  {
    id: "tawaf", label: "Tawaf", subtitle: "7 pusingan", title: "Tawaf",
    intro: "Bermula di Hajar Aswad. Kelilingi Kaabah tujuh kali dengan Kaabah di sebelah kiri.",
    unit: "pusingan",
    before: ["Ambil wuduk, tutup aurat dan mulakan di jajaran Hajar Aswad. Lalui kawasan di luar Hijir Ismail. Niat tawaf umrah secara berasingan adalah sunat menurut Tabung Haji.", 
      ["Contoh lafaz niat tawaf", "Sunat", "اللَّهُمَّ إِنِّي أُرِيدُ طَوَافَ بَيْتِكَ الْحَرَامِ سَبْعَةَ أَشْوَاطٍ طَوَافَ الْعُمْرَةِ لِلَّهِ تَعَالَى", "Allāhumma innī urīdu ṭawāfa baitikal-ḥarāmi sab‘ata asywāṭin, ṭawāfal-‘umrati lillāhi ta‘ālā.", "Ya Allah, aku hendak melakukan tawaf umrah di Baitullah sebanyak tujuh pusingan kerana Allah Taala.", "tawaf"]],
    during: [noFixedDua, ["Takbir di Hajar Aswad", "Sunat", "اللَّهُ أَكْبَرُ", "Allāhu akbar.", "Allah Maha Besar.", "takbir", "Ucapkan takbir ketika sejajar dengan Hajar Aswad. Elakkan berebut untuk menyentuhnya."], rabbana],
    after: ["Selepas tujuh pusingan, teruskan dengan solat sunat tawaf jika berkesempatan."]
  },
  {
    id: "solat", label: "2 rakaat", subtitle: "Sunat selepas tawaf", title: "Solat sunat tawaf",
    intro: "Solat dua rakaat di belakang Maqam Ibrahim jika sesuai, atau di ruang lain dalam Masjidil Haram.",
    next: "Tandakan sudah solat",
    before: ["Niatkan dalam hati untuk solat sunat tawaf dua rakaat kerana Allah.", ["Ayat Maqam Ibrahim", "Bacaan sunat", "وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى", "Wattakhidhū min maqāmi Ibrāhīma muṣallā.", "Jadikanlah Maqam Ibrahim sebagai tempat solat.", "q125", "Petikan Al-Baqarah 2:125, dibaca ketika menuju ke Maqam Ibrahim sebagaimana dalam riwayat Jabir."]],
    during: ["Baca Al-Fatihah pada kedua-dua rakaat. Surah yang disunatkan selepas Al-Fatihah ialah Al-Kafirun pada rakaat pertama dan Al-Ikhlas pada rakaat kedua.", 
      ["Al-Fatihah", "Kedua-dua rakaat", "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", "Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-‘ālamīn. Ar-raḥmānir-raḥīm. Māliki yaumid-dīn. Iyyāka na‘budu wa iyyāka nasta‘īn. Ihdinaṣ-ṣirāṭal-mustaqīm. Ṣirāṭallażīna an‘amta ‘alaihim, ghairil-maghḍūbi ‘alaihim wa laḍ-ḍāllīn.", "Dengan nama Allah Yang Maha Pemurah lagi Maha Mengasihani. Segala puji bagi Allah, Tuhan sekalian alam, Yang Maha Pemurah lagi Maha Mengasihani, Yang Menguasai Hari Pembalasan. Hanya kepada-Mu kami menyembah dan hanya kepada-Mu kami meminta pertolongan. Tunjukilah kami jalan yang lurus, jalan orang yang Engkau beri nikmat, selain mereka yang dimurkai dan mereka yang sesat.", "q1"],
      ["Al-Kafirun", "Sunat · Rakaat pertama", "قُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ ۝ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ لَكُمْ دِينُكُمْ وَلِيَ دِينِ", "Qul yā ayyuhal-kāfirūn. Lā a‘budu mā ta‘budūn. Wa lā antum ‘ābidūna mā a‘bud. Wa lā ana ‘ābidum mā ‘abattum. Wa lā antum ‘ābidūna mā a‘bud. Lakum dīnukum wa liya dīn.", "Katakanlah: Wahai orang kafir! Aku tidak menyembah apa yang kamu sembah. Kamu tidak menyembah apa yang aku sembah. Aku tidak akan menyembah apa yang kamu sembah. Kamu tidak akan menyembah apa yang aku sembah. Bagi kamu agama kamu dan bagiku agamaku.", "q109"],
      ["Al-Ikhlas", "Sunat · Rakaat kedua", "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", "Qul huwallāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakul lahū kufuwan aḥad.", "Katakanlah: Dialah Allah Yang Maha Esa. Allah tempat bergantung segala sesuatu. Dia tidak beranak dan tidak diperanakkan. Tiada sesuatu pun yang setara dengan-Nya.", "q112"]],
    after: ["Selepas salam, anda boleh berdoa dan minum air zamzam sebelum menuju ke Safa.", accept]
  },
  {
    id: "saie", label: "Sa’i", subtitle: "7 perjalanan", title: "Sa’i",
    intro: "Mulakan di Safa. Setiap perjalanan sehala dikira sekali. Perjalanan ketujuh berakhir di Marwah.",
    unit: "perjalanan",
    before: ["Pergi ke Safa selepas tawaf yang sempurna. Hadirkan tujuan untuk melakukan sa’i umrah. Baca petikan ini ketika pertama kali menghampiri Safa.",
      ["Ayat Safa dan Marwah", "Bacaan sunat", "إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ", "Innaṣ-ṣafā wal-marwata min sya‘ā’irillāh.", "Sesungguhnya Safa dan Marwah termasuk dalam syiar Allah.", "q158", "Petikan awal Al-Baqarah 2:158."],
      ["Mulakan di Safa", "Bacaan sunat", "أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ", "Abda’u bimā bada’allāhu bih.", "Aku bermula dengan apa yang Allah mulakan.", "jabir"], dhikr],
    during: [noFixedDua + " Lelaki boleh berlari anak di antara lampu hijau jika keadaan mengizinkan. Wanita berjalan seperti biasa.", dhikr],
    after: ["Perjalanan ketujuh tamat di Marwah. Kemudian teruskan ke tahallul."]
  },
  {
    id: "tahallul", label: "Tahallul", subtitle: "Bercukur atau bergunting", title: "Tahallul",
    intro: "Selepas sa’i, bercukur atau bergunting untuk keluar daripada ihram.",
    next: "Tandakan sudah tahallul",
    before: ["Pastikan tujuh perjalanan sa’i sudah lengkap. Dalam panduan mazhab Syafi‘i, sekurang-kurangnya tiga helai rambut perlu dipotong. Lelaki boleh bercukur atau bergunting. Wanita menggunting hujung rambut."],
    during: ["Selesaikan bercukur atau bergunting. Anda boleh berdoa dengan lafaz pilihan sendiri.", accept],
    after: ["Selepas selesai, larangan ihram berakhir. Semoga Allah menerima umrah anda.", accept]
  }
];
