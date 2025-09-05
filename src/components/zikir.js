import React from 'react';
import './zikir.css'; // Import CSS file for styling

const zikirData = [
    {
        nomor: 1,
        bacaanLatin: 'Subhanallah',
        arab: 'سُبْحَانَ ٱللَّهِ',
        arti: 'Maha Suci Allah',
        kali: '100x',
        kapanDibaca: 'Pagi hari dan sore hari.',
        keutamaan: 'Memuji kebesaran Allah.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 2,
        bacaanLatin: 'Alhamdulillah',
        arab: 'الْحَمْدُ لِلَّهِ',
        arti: 'Segala puji bagi Allah',
        kali: '100x',
        kapanDibaca: 'Pagi hari dan sore hari.',
        keutamaan: 'Menunjukkan rasa syukur kepada Allah.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 3,
        bacaanLatin: 'Astaghfirullah',
        arab: 'أستغفر الله',
        arti: 'Aku memohon ampun kepada Allah',
        kali: '100x',
        kapanDibaca: 'Untuk memohon ampunan dan membersihkan hati.',
        keutamaan: 'Menyucikan dosa dan memohon ampun.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 4,
        bacaanLatin: 'Bismillah',
        arab: 'بِسْمِ ٱللَّهِ',
        arti: 'Dengan nama Allah',
        kali: '5x',
        kapanDibaca: 'Sebelum memulai aktivitas.',
        keutamaan: 'Mendapat berkah dan perlindungan Allah.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 5,
        bacaanLatin: 'Hasbunallahu wa ni’mal wakeel',
        arab: 'حَسْبُنَا ٱللَّهُ وَنِعْمَ ٱللَّهُ ٱلْوَكِيلُ',
        arti: 'Cukuplah Allah sebagai penolong dan Dia adalah sebaik-baik pelindung.',
        kali: '7x',
        kapanDibaca: 'Setiap pagi dan sore.',
        keutamaan: 'Membantu menghadapi kesulitan dan mendapatkan pertolongan Allah.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 6,
        bacaanLatin: 'La ilaha illallah',
        arab: 'لَا إِلَهَ إِلَّا ٱللَّهُ',
        arti: 'Tiada Tuhan selain Allah',
        kali: '100x',
        kapanDibaca: 'Pagi hari dan sore hari.',
        keutamaan: 'Menguatkan iman dan menghapus dosa.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 7,
        bacaanLatin: 'Allahu Akbar',
        arab: 'ٱللَّهُ أَكْبَرُ',
        arti: 'Allah Maha Besar',
        kali: '33x',
        kapanDibaca: 'Setelah shalat.',
        keutamaan: 'Meningkatkan ketakwaan dan rasa syukur.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 8,
        bacaanLatin: 'Lailaha illallah wahdahu la sharika lahu, lahu al-mulku wa lahu al-hamdu wa huwa ala kulli shay’in qadir',
        arab: 'لَا إِلَهَ إِلَّا ٱللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
        arti: 'Tiada Tuhan selain Allah, Yang Maha Esa, tidak ada sekutu bagi-Nya. Milik-Nya lah kerajaan dan pujian, dan Dia Maha Kuasa atas segala sesuatu.',
        kali: '10x',
        kapanDibaca: 'Setelah shalat Subuh dan sebelum matahari terbit.',
        keutamaan: 'Menjaga diri dari bahaya dan mendapatkan pahala.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 9,
        bacaanLatin: 'Sadaqallahul Azim',
        arab: 'صَدَقَ ٱللَّهُ ٱلْعَظِيمُ',
        arti: 'Allah Maha Benar dan Agung',
        kali: '3x',
        kapanDibaca: 'Setelah shalat.',
        keutamaan: 'Menguatkan iman dan mendapatkan berkah.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 10,
        bacaanLatin: 'Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah wa qina azabannar',
        arab: 'رَبَّنَا آتِنَا فِي ٱلدُّنْيَا حَسَنَةً وَفِي ٱلْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ',
        arti: 'Ya Tuhan kami, berikanlah kepada kami kebaikan di dunia dan kebaikan di akhirat serta lindungilah kami dari azab neraka.',
        kali: '7x',
        kapanDibaca: 'Setelah shalat.',
        keutamaan: 'Memohon kebaikan di dunia dan akhirat serta perlindungan dari api neraka.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 11,
        bacaanLatin: 'Qul huwallahu ahad',
        arab: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
        arti: 'Katakanlah, Dia adalah Allah Yang Maha Esa',
        kali: '3x',
        kapanDibaca: 'Setelah shalat.',
        keutamaan: 'Meneguhkan tauhid dan iman.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 12,
        bacaanLatin: 'Qul a’udhu bi rabbil-falaq',
        arab: 'قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ',
        arti: 'Katakanlah: Aku berlindung kepada Tuhan Yang Menguasai subuh.',
        kali: '3x',
        kapanDibaca: 'Sebelum tidur.',
        keutamaan: 'Meminta perlindungan dari segala keburukan.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 13,
        bacaanLatin: 'Qul a’udhu bi rabbin-nas',
        arab: 'قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ',
        arti: 'Katakanlah: Aku berlindung kepada Tuhan manusia.',
        kali: '3x',
        kapanDibaca: 'Sebelum tidur.',
        keutamaan: 'Meminta perlindungan dari godaan syaitan.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 14,
        bacaanLatin: 'Subhanallahi wa bihamdiH',
        arab: 'سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ',
        arti: 'Maha Suci Allah dan dengan pujian-Nya',
        kali: '100x',
        kapanDibaca: 'Pagi hari dan sore hari.',
        keutamaan: 'Menghapus dosa dan memberikan pahala.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 15,
        bacaanLatin: 'La hawla wa la quwwata illa billah',
        arab: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
        arti: 'Tidak ada daya dan upaya kecuali dengan pertolongan Allah',
        kali: '100x',
        kapanDibaca: 'Pagi hari dan sore hari.',
        keutamaan: 'Mendapat pertolongan dan kekuatan dari Allah.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 16,
        bacaanLatin: 'Allahu la ilaha illa Huwa, Al-Hayyul-Qayyum',
        arab: 'ٱللَّهُ لَا إِلَهَ إِلَّا هُوَ ٱلْحَيُّ ٱلْقَيُّومُ',
        arti: 'Allah, tidak ada Tuhan selain Dia, Yang Maha Hidup dan Maha Menjaga.',
        kali: '10x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Menjaga diri dari bahaya dan mendapatkan perlindungan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 17,
        bacaanLatin: 'Ya Latif',
        arab: 'يَا لَطِيفُ',
        arti: 'Wahai Yang Maha Lembut',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kelembutan dan kebaikan dari Allah.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 18,
        bacaanLatin: 'Ya Rahman',
        arab: 'يَا رَحْمَنُ',
        arti: 'Wahai Yang Maha Penyayang',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kasih sayang dan rahmat dari Allah.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 19,
        bacaanLatin: 'Ya Aziz',
        arab: 'يَا عَزِيزُ',
        arti: 'Wahai Yang Maha Perkasa',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kekuatan dan kehormatan dari Allah.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 20,
        bacaanLatin: 'Ya Ghaffar',
        arab: 'يَا غَفَّارُ',
        arti: 'Wahai Yang Maha Pengampun',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon ampunan dan penghapusan dosa.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 21,
        bacaanLatin: 'Ya Khabir',
        arab: 'يَا خَبِيرُ',
        arti: 'Wahai Yang Maha Mengetahui',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon pengetahuan dan kebijaksanaan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 22,
        bacaanLatin: 'La ilaha illallah wahdahu la sharika lahu',
        arab: 'لَا إِلَهَ إِلَّا ٱللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
        arti: 'Tiada Tuhan selain Allah Yang Maha Esa, tidak ada sekutu bagi-Nya.',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Menguatkan tauhid dan iman.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 23,
        bacaanLatin: 'Astaghfirullah Rabbi min kulli dhambin wa atubu ilayh',
        arab: 'أستغفر الله رَبِّي مِن كُلِّ ذَنْبٍ وَأَتُوبُ إِلَيْهِ',
        arti: 'Aku memohon ampun kepada Allah Tuhanku dari segala dosa dan aku bertobat kepada-Nya.',
        kali: '70x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon ampunan dan tawbat.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 24,
        bacaanLatin: 'Bismillahi al-ladhi la yadurru ma’asmihi shay’un fi al-ardi wa la fi as-sama’ wa huwa as-sami’ al-‘alim',
        arab: 'بِسْمِ ٱللَّهِ ٱلَّذِي لَا يَضُرُّ مَعَ ٱسْمِهِ شَيْءٌ فِي ٱلْأَرْضِ وَلَا فِي ٱلسَّمَاءِ وَهُوَ ٱلسَّمِيعُ ٱلْعَلِيمُ',
        arti: 'Dengan nama Allah yang tidak membahayakan apapun dengan nama-Nya di bumi maupun di langit dan Dia Maha Mendengar lagi Maha Mengetahui.',
        kali: '3x',
        kapanDibaca: 'Sebelum keluar rumah.',
        keutamaan: 'Menjaga diri dari bahaya.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 25,
        bacaanLatin: 'Subhanallahi wa bihamdiH, Subhanallahil azim',
        arab: 'سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ، سُبْحَانَ ٱللَّهِ ٱلْعَظِيمُ',
        arti: 'Maha Suci Allah dan dengan pujian-Nya, Maha Suci Allah Yang Maha Agung',
        kali: '100x',
        kapanDibaca: 'Pagi hari dan sore hari.',
        keutamaan: 'Menghapus dosa dan memperoleh pahala.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 26,
        bacaanLatin: 'La ilaha illallah wahdahu la sharika lahu, lahu al-mulku wa lahu al-hamdu',
        arab: 'لَا إِلَهَ إِلَّا ٱللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ',
        arti: 'Tiada Tuhan selain Allah, Yang Maha Esa, tidak ada sekutu bagi-Nya. Milik-Nya lah kerajaan dan pujian.',
        kali: '10x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Mendapatkan berkah dan perlindungan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 27,
        bacaanLatin: 'Qul ya ayyuha al-kafirun',
        arab: 'قُلْ يَا أَيُّهَا ٱلْكَافِرُونَ',
        arti: 'Katakanlah: Wahai orang-orang kafir',
        kali: '3x',
        kapanDibaca: 'Sebelum tidur.',
        keutamaan: 'Menghapus dosa dan menenangkan hati.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 28,
        bacaanLatin: 'Qul huwallahu ahad, Allahus-samad',
        arab: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ، ٱللَّهُ ٱلسَّمَدُ',
        arti: 'Katakanlah, Dia adalah Allah Yang Maha Esa, Allah tempat bergantung.',
        kali: '3x',
        kapanDibaca: 'Sebelum tidur.',
        keutamaan: 'Meneguhkan tauhid.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 29,
        bacaanLatin: 'Allahumma inni as’aluka al-jannah',
        arab: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ ٱلْجَنَّةَ',
        arti: 'Ya Allah, aku memohon kepada-Mu surga.',
        kali: '7x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon surga dan keselamatan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 30,
        bacaanLatin: 'Allahumma inni a’udzu bika min al-munkar',
        arab: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ ٱلْمُنْكَرِ',
        arti: 'Ya Allah, aku berlindung kepada-Mu dari perbuatan yang buruk.',
        kali: '7x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon perlindungan dari perbuatan buruk.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 31,
        bacaanLatin: 'Subhanaka Allahumma wa bihamdiKa',
        arab: 'سُبْحَانَكَ ٱللَّهُمَّ وَبِحَمْدِكَ',
        arti: 'Maha Suci Engkau Ya Allah dan dengan pujian-Mu',
        kali: '10x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memuji Allah dan meminta ampun.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 32,
        bacaanLatin: 'Bismillahi al-ladhi la yadurru ma’asmihi shay’un fi al-ardi wa la fi as-sama’',
        arab: 'بِسْمِ ٱللَّهِ ٱلَّذِي لَا يَضُرُّ مَعَ ٱسْمِهِ شَيْءٌ فِي ٱلْأَرْضِ وَلَا فِي ٱلسَّمَاءِ',
        arti: 'Dengan nama Allah yang tidak membahayakan apapun dengan nama-Nya di bumi maupun di langit.',
        kali: '3x',
        kapanDibaca: 'Sebelum bepergian.',
        keutamaan: 'Menjaga diri dari bahaya dan malapetaka.',
        jenisZikir: 'Keduanya'
      },
      {
        nomor: 33,
        bacaanLatin: 'Inna allaha wa malaikatahu yusalluna ‘ala an-nabi',
        arab: 'إِنَّ ٱللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى ٱلنَّبِيِّ',
        arti: 'Sesungguhnya Allah dan malaikat-Nya bersalawat kepada Nabi.',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Mendapatkan rahmat dan keberkahan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 34,
        bacaanLatin: 'Allahumma salli ‘ala Muhammad wa ‘ala ali Muhammad',
        arab: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ',
        arti: 'Ya Allah, limpahkanlah salawat kepada Muhammad dan keluarga Muhammad.',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memperoleh syafaat dan rahmat.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 35,
        bacaanLatin: 'Wa la hawla wa la quwwata illa billah',
        arab: 'وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
        arti: 'Tidak ada daya dan upaya kecuali dengan pertolongan Allah',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Mendapatkan pertolongan dan kekuatan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 36,
        bacaanLatin: 'Rabbana la tuzigh qulubana ba’da idh hadaytana',
        arab: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا',
        arti: 'Ya Tuhan kami, janganlah Engkau sesatkan hati kami setelah Engkau memberikan petunjuk kepada kami.',
        kali: '7x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon agar hati tetap dalam petunjuk dan kebenaran.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 37,
        bacaanLatin: 'Rabbana la tukhzilna yawma la yanfa’u malun wa la banuun',
        arab: 'رَبَّنَا لَا تُخْزِنَا يَوْمَ لَا يَنْفَعُ مَالٌ وَلَا بَنُونَ',
        arti: 'Ya Tuhan kami, janganlah Engkau hinakan kami pada hari ketika tidak bermanfaat harta dan anak-anak.',
        kali: '7x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon agar tidak dihina pada hari kiamat.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 38,
        bacaanLatin: 'Allahumma inni as’aluka al-‘afwa wal-‘afiyah',
        arab: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ ٱلْعَفْوَ وَٱلْعَافِيَةَ',
        arti: 'Ya Allah, aku memohon ampunan dan kesehatan.',
        kali: '10x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon ampunan dan kesehatan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 39,
        bacaanLatin: 'Ya Quddus',
        arab: 'يَا قُدُّوسُ',
        arti: 'Wahai Yang Maha Suci',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kesucian dan perlindungan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 40,
        bacaanLatin: 'Ya Rahim',
        arab: 'يَا رَحِيمُ',
        arti: 'Wahai Yang Maha Pengasih',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kasih sayang dan kelembutan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 41,
        bacaanLatin: 'Ya Mu’min',
        arab: 'يَا مُؤْمِنُ',
        arti: 'Wahai Yang Maha Beriman',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon iman dan ketenangan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 42,
        bacaanLatin: 'Ya Hadi',
        arab: 'يَا هَادِي',
        arti: 'Wahai Yang Maha Memberi Petunjuk',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon petunjuk dan hidayah.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 43,
        bacaanLatin: 'Ya Fattah',
        arab: 'يَا فَتَّاحُ',
        arti: 'Wahai Yang Maha Pembuka',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kemudahan dan pembukaan jalan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 44,
        bacaanLatin: 'Ya Alim',
        arab: 'يَا عَلِيمُ',
        arti: 'Wahai Yang Maha Mengetahui',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon pengetahuan dan kebijaksanaan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 45,
        bacaanLatin: 'Ya Malik',
        arab: 'يَا مَالِكُ',
        arti: 'Wahai Yang Maha Memiliki',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kepemilikan dan kekuatan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 46,
        bacaanLatin: 'Ya Jami’',
        arab: 'يَا جَامِعُ',
        arti: 'Wahai Yang Maha Mengumpulkan',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon penyatuan dan kebersamaan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 47,
        bacaanLatin: 'Ya Qahhar',
        arab: 'يَا قَهَّارُ',
        arti: 'Wahai Yang Maha Menaklukkan',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon ketenangan dan kekuatan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 48,
        bacaanLatin: 'Ya Ghaffar',
        arab: 'يَا غَفَّارُ',
        arti: 'Wahai Yang Maha Pengampun',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon ampunan dan penghapusan dosa.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 49,
        bacaanLatin: 'Ya Khaliq',
        arab: 'يَا خَالِقُ',
        arti: 'Wahai Yang Maha Pencipta',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon penciptaan dan perubahan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 50,
        bacaanLatin: 'Ya Ba’ith',
        arab: 'يَا بَاعِثُ',
        arti: 'Wahai Yang Maha Menghidupkan',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kehidupan dan pembaharuan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 51,
        bacaanLatin: 'Ya Sattar',
        arab: 'يَا سَتَّارُ',
        arti: 'Wahai Yang Maha Menutup',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon perlindungan dan penutupan aib.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 52,
        bacaanLatin: 'Ya Karim',
        arab: 'يَا كَرِيمُ',
        arti: 'Wahai Yang Maha Pemurah',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kemurahan dan kebaikan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 53,
        bacaanLatin: 'Ya Razzaq',
        arab: 'يَا رَزَّاقُ',
        arti: 'Wahai Yang Maha Pemberi Rizki',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon rezeki dan kelimpahan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 54,
        bacaanLatin: 'Ya Shafi',
        arab: 'يَا شَافِي',
        arti: 'Wahai Yang Maha Penyembuh',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kesembuhan dan kesehatan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 55,
        bacaanLatin: 'Ya Hadi',
        arab: 'يَا هَادِي',
        arti: 'Wahai Yang Maha Memberi Petunjuk',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon petunjuk dan hidayah.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 56,
        bacaanLatin: 'Ya Haqq',
        arab: 'يَا حَقُّ',
        arti: 'Wahai Yang Maha Benar',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kebenaran dan keadilan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 57,
        bacaanLatin: 'Ya Wakil',
        arab: 'يَا وَكِيلُ',
        arti: 'Wahai Yang Maha Memelihara',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon perlindungan dan penjagaan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 58,
        bacaanLatin: 'Ya Quddus',
        arab: 'يَا قُدُّوسُ',
        arti: 'Wahai Yang Maha Suci',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kesucian dan perlindungan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 59,
        bacaanLatin: 'Ya Awwal',
        arab: 'يَا أَوَّلُ',
        arti: 'Wahai Yang Maha Awal',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon pembukaan dan awal yang baik.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 60,
        bacaanLatin: 'Ya Akhir',
        arab: 'يَا آخِرُ',
        arti: 'Wahai Yang Maha Akhir',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon akhir yang baik dan keselamatan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 61,
        bacaanLatin: 'Ya Zahir',
        arab: 'يَا ظَاهِرُ',
        arti: 'Wahai Yang Maha Nyata',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kejelasan dan penampakan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 62,
        bacaanLatin: 'Ya Batin',
        arab: 'يَا بَاطِنُ',
        arti: 'Wahai Yang Maha Tersembunyi',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon pemahaman dan perlindungan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 63,
        bacaanLatin: 'Ya Muhyi',
        arab: 'يَا مُحْيِي',
        arti: 'Wahai Yang Maha Menghidupkan',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kehidupan dan kekuatan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 64,
        bacaanLatin: 'Ya Mumit',
        arab: 'يَا مُبِيتُ',
        arti: 'Wahai Yang Maha Mematikan',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kematian yang baik dan aman.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 65,
        bacaanLatin: 'Ya Razzaq',
        arab: 'يَا رَزَّاقُ',
        arti: 'Wahai Yang Maha Pemberi Rizki',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon rezeki dan kelimpahan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 66,
        bacaanLatin: 'Ya Qabid',
        arab: 'يَا قَابِضُ',
        arti: 'Wahai Yang Maha Menahan',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon penahanan dan perlindungan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 67,
        bacaanLatin: 'Ya Basit',
        arab: 'يَا بَاسِطُ',
        arti: 'Wahai Yang Maha Melapangkan',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kelapangan dan kemudahan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 68,
        bacaanLatin: 'Ya Khafid',
        arab: 'يَا خَافِضُ',
        arti: 'Wahai Yang Maha Merendahkan',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kerendahan hati dan perlindungan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 69,
        bacaanLatin: 'Ya Rafi',
        arab: 'يَا رَافِعُ',
        arti: 'Wahai Yang Maha Mengangkat',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon pengangkatan derajat dan kekuatan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 70,
        bacaanLatin: 'Ya Mu’izz',
        arab: 'يَا مُعِزُّ',
        arti: 'Wahai Yang Maha Memuliakan',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kemuliaan dan keberanian.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 71,
        bacaanLatin: 'Ya Muzil',
        arab: 'يَا مُذِلُّ',
        arti: 'Wahai Yang Maha Menghinakan',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon perlindungan dari kehinaan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 72,
        bacaanLatin: 'Ya Sami’',
        arab: 'يَا سَمِيعُ',
        arti: 'Wahai Yang Maha Mendengar',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon pendengaran dan perhatian.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 73,
        bacaanLatin: 'Ya Basir',
        arab: 'يَا بَصِيرُ',
        arti: 'Wahai Yang Maha Melihat',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon penglihatan dan perlindungan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 74,
        bacaanLatin: 'Ya Hakim',
        arab: 'يَا حَكِيمُ',
        arti: 'Wahai Yang Maha Bijaksana',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kebijaksanaan dan petunjuk.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 75,
        bacaanLatin: 'Ya A’la',
        arab: 'يَا عَلَىٰ',
        arti: 'Wahai Yang Maha Tinggi',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon ketinggian dan kemuliaan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 76,
        bacaanLatin: 'Ya Kabir',
        arab: 'يَا كَبِيرُ',
        arti: 'Wahai Yang Maha Besar',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kebesaran dan kekuatan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 77,
        bacaanLatin: 'Ya Khabir',
        arab: 'يَا خَبِيرُ',
        arti: 'Wahai Yang Maha Mengetahui',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon pengetahuan dan wawasan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 78,
        bacaanLatin: 'Ya Muta’ali',
        arab: 'يَا مُتَعَالِي',
        arti: 'Wahai Yang Maha Tinggi',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon ketinggian dan kehormatan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 79,
        bacaanLatin: 'Ya Mutakabbir',
        arab: 'يَا مُتَكَبِّر',
        arti: 'Wahai Yang Maha Agung',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kebesaran dan kemuliaan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 80,
        bacaanLatin: 'Ya Waliyy',
        arab: 'يَا وَلِيُّ',
        arti: 'Wahai Yang Maha Melindungi',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon perlindungan dan dukungan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 81,
        bacaanLatin: 'Ya Muwalli',
        arab: 'يَا مُوَالِي',
        arti: 'Wahai Yang Maha Memimpin',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kepemimpinan dan bimbingan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 82,
        bacaanLatin: 'Ya Jamil',
        arab: 'يَا جَمِيلُ',
        arti: 'Wahai Yang Maha Indah',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon keindahan dan kebaikan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 83,
        bacaanLatin: 'Ya Jalil',
        arab: 'يَا جَلِيلُ',
        arti: 'Wahai Yang Maha Mulia',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kemuliaan dan kekuatan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 84,
        bacaanLatin: 'Ya Karim',
        arab: 'يَا كَرِيمُ',
        arti: 'Wahai Yang Maha Dermawan',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kemurahan dan berkah.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 85,
        bacaanLatin: 'Ya Rauf',
        arab: 'يَا رَؤُوفُ',
        arti: 'Wahai Yang Maha Penyayang',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kasih sayang dan perlindungan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 86,
        bacaanLatin: 'Ya Mujib',
        arab: 'يَا مُجِيبُ',
        arti: 'Wahai Yang Maha Mengabulkan',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon terkabulnya doa dan permintaan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 87,
        bacaanLatin: 'Ya Mustajib',
        arab: 'يَا مُسْتَجِيبُ',
        arti: 'Wahai Yang Maha Mengabulkan Doa',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon agar doa diterima dan permohonan dipenuhi.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 88,
        bacaanLatin: 'Ya Muqit',
        arab: 'يَا مُقِيتُ',
        arti: 'Wahai Yang Maha Memelihara',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon pemeliharaan dan keselamatan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 89,
        bacaanLatin: 'Ya Qadir',
        arab: 'يَا قَادِرُ',
        arti: 'Wahai Yang Maha Kuasa',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kekuatan dan kemampuan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 90,
        bacaanLatin: 'Ya Hakim',
        arab: 'يَا حَكِيمُ',
        arti: 'Wahai Yang Maha Bijaksana',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kebijaksanaan dan petunjuk.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 91,
        bacaanLatin: 'Ya Mughni',
        arab: 'يَا مُغْنِيُ',
        arti: 'Wahai Yang Maha Mencukupkan',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon kecukupan dan keberkahan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 92,
        bacaanLatin: 'Ya Fattah',
        arab: 'يَا فَتَّاحُ',
        arti: 'Wahai Yang Maha Membuka',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon pembukaan dan kemudahan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 93,
        bacaanLatin: 'Ya Raziq',
        arab: 'يَا رَازِقُ',
        arti: 'Wahai Yang Maha Pemberi Rizki',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon rezeki dan kelimpahan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 94,
        bacaanLatin: 'Ya Ghafur',
        arab: 'يَا غَفُورُ',
        arti: 'Wahai Yang Maha Pengampun',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon ampunan dan pengampunan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 95,
        bacaanLatin: 'Ya Ghafir',
        arab: 'يَا غَافِرُ',
        arti: 'Wahai Yang Maha Pengampun',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon pengampunan dan penghapusan dosa.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 96,
        bacaanLatin: 'Ya Jalil',
        arab: 'يَا جَلِيلُ',
        arti: 'Wahai Yang Maha Mulia',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon kemuliaan dan kehormatan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 97,
        bacaanLatin: 'Ya Kafir',
        arab: 'يَا كَافِرُ',
        arti: 'Wahai Yang Maha Menolak',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon perlindungan dari kekafiran.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 98,
        bacaanLatin: 'Ya Taufiq',
        arab: 'يَا تَوْفِيقُ',
        arti: 'Wahai Yang Maha Memberi Taufik',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon petunjuk dan keberhasilan.',
        jenisZikir: 'Pagi'
      },
      {
        nomor: 99,
        bacaanLatin: 'Ya Mufid',
        arab: 'يَا مُفِيدُ',
        arti: 'Wahai Yang Maha Memberi Manfaat',
        kali: '100x',
        kapanDibaca: 'Sore hari.',
        keutamaan: 'Memohon manfaat dan kebaikan.',
        jenisZikir: 'Sore'
      },
      {
        nomor: 100,
        bacaanLatin: 'Ya Muntaqim',
        arab: 'يَا مُنْتَقِمُ',
        arti: 'Wahai Yang Maha Pembalas Dendam',
        kali: '100x',
        kapanDibaca: 'Pagi hari.',
        keutamaan: 'Memohon keadilan dan pembalasan.',
        jenisZikir: 'Pagi'
      }
  
];

const Zikir = () => {
  return (
    <div className="zikir-container">
      <div className="overview-card">
        <h2>Fitur Zikir Harian</h2>
        <p>
          Zikir adalah praktik ibadah dalam Islam yang melibatkan menyebut nama Allah atau frase tertentu secara berulang-ulang sebagai bentuk pengingat, pujian, atau permohonan. Tujuan utama dari zikir adalah untuk mendekatkan diri kepada Allah, mendapatkan keberkahan, dan meningkatkan kesadaran spiritual.
        </p>
      </div>
      <table className="zikir-table">
        <thead>
          <tr>
            <th>Nomor</th>
            <th>Bacaan Latin</th>
            <th>Arab</th>
            <th>Arti</th>
            <th>Berapa Kali</th>
            <th>Kapan Dibaca</th>
            <th>Keutamaan</th>
            <th>Jenis Zikir : Pagi/Petang</th>
          </tr>
        </thead>
        <tbody>
          {zikirData.map((zikir) => (
            <tr key={zikir.nomor}>
              <td>{zikir.nomor}</td>
              <td>{zikir.bacaanLatin}</td>
              <td>{zikir.arab}</td>
              <td>{zikir.arti}</td>
              <td>{zikir.kali}</td>
              <td>{zikir.kapanDibaca}</td>
              <td>{zikir.keutamaan}</td>
              <td>{zikir.jenisZikir}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Zikir;
