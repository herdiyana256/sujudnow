import React from 'react';
import { Link } from 'react-router-dom';
import './reflections.css';

const Reflections = () => {
  const reflections = {
    motivasi: [
      "1. Setiap langkah kecil menuju tujuan adalah pencapaian yang patut dirayakan.",
      "2. Hidup bukan tentang menunggu badai berlalu, tetapi tentang belajar menari dalam hujan.",
      "3. Kunci untuk mencapai kesuksesan adalah konsistensi dalam tindakan.",
      "4. Keberanian bukanlah ketiadaan ketakutan, tetapi kemampuan untuk melawan ketakutan.",
      "5. Setiap hari adalah kesempatan baru untuk memperbaiki diri dan mencapai tujuan.",
      "6. Keberhasilan sering kali datang kepada mereka yang tetap berusaha meskipun menghadapi kegagalan.",
      "7. Tetap fokus pada tujuan Anda, dan jangan biarkan rintangan menghentikan Anda.",
      "8. Jangan biarkan kesulitan hari ini menghalangi impian Anda untuk masa depan.",
      "9. Berusaha keras adalah kunci untuk mencapai apa yang Anda inginkan.",
      "10. Jangan takut gagal; takutlah jika Anda tidak pernah mencoba."
    ],
    ceritaInspiratif: [
      "1. Kisah Pembuka Jalan: Seorang pemuda bernama Ahmad, yang berasal dari desa kecil, selalu bermimpi menjadi dokter. Dengan tekad dan kerja keras, ia belajar dengan giat, mendapatkan beasiswa, dan akhirnya menyelesaikan pendidikannya. Sekarang, ia membantu masyarakatnya sebagai dokter.",
      "2. Bantuan di Waktu Kritis: Ibu Rina, seorang guru, menemukan anak muridnya yang kekurangan bahan pelajaran. Ia mengumpulkan sumbangan dari teman-temannya dan membeli buku serta alat tulis untuk anak-anak yang membutuhkan, memberikan mereka kesempatan belajar yang lebih baik.",
      "3. Perubahan dari Kegagalan: Ali mengalami kegagalan dalam bisnisnya yang pertama, namun ia tidak menyerah. Dengan pelajaran dari kesalahan sebelumnya, ia memulai bisnis baru yang sukses dan memberikan pekerjaan bagi banyak orang.",
      "4. Mendukung Impian Teman: Sarah memiliki impian untuk membuka kafe. Teman-temannya menyumbangkan waktu dan uang untuk membantu merealisasikan impian Sarah. Kini, kafe tersebut menjadi tempat yang populer di kota mereka.",
      "5. Kekuatan Doa: Setelah kehilangan pekerjaan, Farhan berdoa dan berusaha dengan tekun. Dia akhirnya mendapatkan tawaran pekerjaan yang lebih baik dan merasa terberkati atas dukungan Allah dalam proses tersebut.",
      "6. Komunitas yang Peduli: Sebuah komunitas di kota kecil memutuskan untuk membersihkan taman lokal yang terabaikan. Kerja sama dan dedikasi mereka mengubah taman tersebut menjadi tempat yang indah dan bermanfaat bagi semua orang.",
      "7. Semangat dalam Kesehatan: Dina menghadapi tantangan kesehatan yang besar, tetapi dia tidak menyerah. Dengan semangat dan dukungan keluarga, dia berhasil melalui proses pengobatan dan kembali menjalani hidup yang aktif dan sehat.",
      "8. Mengatasi Keterbatasan: Laila, seorang penyandang disabilitas, memulai usaha kecil dari rumah dan meraih sukses. Ia menjadi inspirasi bagi banyak orang untuk melihat potensi di balik keterbatasan fisik.",
      "9. Menemukan Kembali Keluarga: Setelah bertahun-tahun terpisah, Ahmad dan keluarganya akhirnya bertemu kembali. Mereka merayakan pertemuan tersebut dengan penuh sukacita dan merasa bersyukur atas kesempatan untuk bersatu kembali.",
      "10. Sukses di Usia Muda: Ali, di usia 18 tahun, memulai sebuah organisasi non-profit untuk membantu anak-anak yatim piatu. Organisasinya tumbuh pesat dan memberikan manfaat besar bagi banyak anak."
    ],
    kutipanTokoh: [
        "1. 'Satu-satunya yang lebih baik daripada memiliki satu teman adalah memiliki dua.' - Imam Ali bin Abi Talib",
        "2. 'Kebaikan itu seperti bunga, hanya tumbuh jika kita merawatnya.' - Saidina Umar bin Khattab",
        "3. 'Apa yang kamu tanam, itulah yang akan kamu tuai.' - Nabi Muhammad SAW",
        "4. 'Kemuliaan yang sebenarnya adalah ketika kita mengukur hidup kita dengan amal dan kebaikan, bukan dengan kekayaan.' - Imam Al-Ghazali",
        "5. 'Manusia terbaik adalah mereka yang paling bermanfaat bagi orang lain.' - Nabi Muhammad SAW",
        "6. 'Pengetahuan tanpa amal adalah seperti pohon tanpa buah.' - Imam Syafi'i",
        "7. 'Cinta untuk saudaramu seperti engkau mencintai dirimu sendiri.' - Hadis Nabi Muhammad SAW",
        "8. 'Jangan melihat siapa yang berbicara, tetapi dengarkan apa yang dikatakannya.' - Imam Al-Ghazali",
        "9. 'Keberanian sejati adalah kemampuan untuk bertahan dalam ketakutan yang besar.' - Ibn Sina (Avicenna)",
        "10. 'Kebijaksanaan adalah harta yang lebih berharga daripada emas dan perak.' - Saidina Ali bin Abi Talib"
    ],
    
    renunganHati: [
        "1. 'Kedamaian tidak ditemukan dalam kesempurnaan dunia, tetapi dalam penerimaan kita terhadap ketidaksempurnaan.'",
        "2. 'Kadang-kadang, dalam kesunyian hati kita, kita menemukan suara yang paling keras yang memberi tahu kita arah kita.'",
        "3. 'Setiap kesulitan adalah kesempatan untuk mendekatkan diri kepada diri sendiri dan kepada Tuhan.'",
        "4. 'Hidup ini sementara, jadi pilihlah untuk mengisi hari-hari kita dengan rasa syukur dan cinta.'",
        "5. 'Jangan takut pada kegelapan, karena bintang-bintang hanya terlihat dalam gelap.'",
        "6. 'Kebahagiaan adalah ketika apa yang kita pikirkan, katakan, dan lakukan selaras.'",
        "7. 'Jangan mencari kebahagiaan di luar diri, karena semua jawaban ada di dalam dirimu.'",
        "8. 'Rasa sakit adalah guru yang bijaksana, ia mengajarkan kita untuk menjadi lebih kuat.'",
        "9. 'Hidup bukanlah tentang menunggu badai berlalu, tapi belajar menari di tengah hujan.'",
        "10. 'Setiap hari adalah lembaran baru dalam buku kehidupan; tulislah dengan pena kebijaksanaan dan cinta.'"
    ],
    
  };
  return (
    <div>

      {/* Topbar start */}
      <div className="container-fluid fixed-top">
        <div className="container topbar d-none d-lg-block">
          <div className="topbar-inner">
            <div className="row gx-0">
              <div className="col-lg-7 text-start">
                <div className="h-100 d-inline-flex align-items-center me-4">
                  <span className="fa fa-phone-alt me-2 text-dark" />
                  <a href="tel:+6289628127896" className="text-secondary">
                    <span>+62 896 2812 7896</span>
                  </a>
                </div>
                <div className="h-100 d-inline-flex align-items-center">
                  <span className="far fa-envelope me-2 text-dark" />
                  <a href="mailto:herdiyanitdev@gmail.com" className="text-secondary">
                    <span>herdiyanitdev@gmail.com</span>
                  </a>
                </div>
              </div>
              <div className="col-lg-5 text-end">
                <div className="h-100 d-inline-flex align-items-center">
                  <span className="text-body">Follow Us:</span>
                  <a className="text-dark px-2" href="https://facebook.com">
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a className="text-dark px-2" href="https://twitter.com">
                    <i className="fab fa-twitter" />
                  </a>
                  <a className="text-dark px-2" href="https://linkedin.com">
                    <i className="fab fa-linkedin-in" />
                  </a>
                  <a className="text-dark px-2" href="https://instagram.com">
                    <i className="fab fa-instagram" />
                  </a>
                  <a className="text-body ps-4" href="#">
                    <i className="fa fa-lock text-dark me-1" /> Signup/login
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <nav className="navbar navbar-light navbar-expand-lg py-3">
            <Link to="/" className="navbar-brand">
              <h1 className="mb-0">
                Sujud<span className="text-primary">Now</span>
              </h1>
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
            >
              <span className="fa fa-bars text-primary" />
            </button>
            <div className="collapse navbar-collapse bg-white" id="navbarCollapse">
              <div className="navbar-nav ms-lg-auto mx-xl-auto">
                <Link to="/" className="nav-item nav-link active">Dashboard</Link>
                <Link to="/about" className="nav-item nav-link">Tentang</Link>
                <Link to="/activity" className="nav-item nav-link">Aktivitas</Link>
                <Link to="/reflections" className="nav-item nav-link">Refleksi</Link>
                <div className="nav-item dropdown">
                  <a
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown"
                  >
                    Menu
                  </a>
                  <div className="dropdown-menu m-0 rounded-0">
                    <Link to="/alquran" className="dropdown-item">Al Quran</Link>
                    <Link to="/prayer_time" className="dropdown-item">Waktu Sholat</Link>
                    <Link to="/qiblat" className="dropdown-item">Arah Kiblat</Link>
                    <Link to="/calendar" className="dropdown-item">Kalender Hijriah</Link>
                    <Link to="/zikir" className="dropdown-item">Zikir Harian</Link>
                    <Link to="/hadith" className="dropdown-item">Hadith Harian</Link>
                    <Link to="/zakat_cal" className="dropdown-item">Kalkulator Zakat</Link>
                    <Link to="/husna" className="dropdown-item">Asma Al Husna</Link>
                    <Link to="/donasi" className="dropdown-item">Donasi</Link>

                  </div>
                </div>
                <Link to="/contact" className="nav-item nav-link">Kontak</Link>
              </div>
              <Link to="/donasi" className="btn btn-primary py-2 px-4 d-none d-xl-inline-block">Donasi</Link>
            </div>
          </nav>
        </div>
      </div>
      {/* Topbar End */}

      {/* Hero Start */}
      <div className="container-fluid hero-header">
        <div className="container">
          <div className="row">
            <div className="col-lg-7">
              <div className="hero-header-inner animated zoomIn">
                <h1 className="display-1 text-dark">Refleksi</h1>
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item">
                    <Link to="#">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item text-dark" aria-current="page">
                    Refleksi
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Hero End */}

      {/* Reflections Content Start */}
      <div className="container py-5">
        <h2 className="mb-4">Kumpulan Refleksi Inspiratif</h2>
        <p><b>Kumpulan Refleksi Inspiratif</b> adalah bagian dari halaman "Refleksi" yang menampilkan koleksi refleksi atau renungan yang inspiratif. Konten ini mencakup berbagai jenis refleksi, termasuk motivasi, cerita inspiratif, kutipan tokoh terkenal, dan renungan hati.</p>
        <p>Setiap bagian dari refleksi ini ditulis untuk memberikan inspirasi, dorongan, dan introspeksi kepada pembaca, dengan tujuan untuk <i>membangkitkan semangat, memberikan wawasan, dan mendorong pengembangan pribadi serta spiritual</i>.</p>
        {/* Refleksi Motivasi */}
        <div className="card-item">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Tentang Motivasi:</h3>
            </div>
            <div className="card-body">
              <ul className="list-unstyled">
                {reflections.motivasi.map((item, index) => (
                  <li key={index} className="mb-2">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Refleksi Cerita Inspiratif */}
        <div className="card-item">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Cerita Inspiratif:</h3>
            </div>
            <div className="card-body">
              <ul className="list-unstyled">
                {reflections.ceritaInspiratif.map((item, index) => (
                  <li key={index} className="mb-2">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Refleksi Kutipan Tokoh */}
        <div className="card-item">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Kutipan Tokoh Islam:</h3>
            </div>
            <div className="card-body">
              <ul className="list-unstyled">
                {reflections.kutipanTokoh.map((item, index) => (
                  <li key={index} className="mb-2">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Refleksi Renungan Hati */}
        <div className="card-item">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Renungan Hati:</h3>
            </div>
            <div className="card-body">
              <ul className="list-unstyled">
                {reflections.renunganHati.map((item, index) => (
                  <li key={index} className="mb-2">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      
      {/* Reflections Content End */}

      {/* Footer Start */}
      <div className="container-fluid footer pt-5">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-7">
              <h1 className="text-light mb-0">Langganan Newsletter Kami</h1>
              <p className="text-secondary">Dapatkan berita terbaru dan tips lainnya</p>
            </div>
            <div className="col-lg-5">
              <div className="position-relative">
                <input
                  className="form-control border-0 w-100 py-3 pe-5"
                  type="text"
                  placeholder="Email Anda"
                />
                <button
                  type="button"
                  className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2"
                >
                  Langgan
                </button>
              </div>
            </div>
          </div>

          <div className="row g-4 footer-inner mt-5">
            <div className="col-md-6 col-lg-3">
              <h4 className="text-light mb-4">SujudNow</h4>
              <p className="mb-4 text-secondary">
                SujudNow membantu Anda dengan rutinitas spiritual sehari-hari, termasuk jadwal sholat, panduan doa, Hadith, dan Al Quran.
              </p>
              <Link to="/donasi" className="btn btn-primary py-2 px-4 d-none d-xl-inline-block">Donasi</Link>

            </div>
            <div className="col-md-6 col-lg-3">
              <h4 className="text-light mb-4">Kontak Kami</h4>
              <p className="text-secondary mb-1">Telepon:</p>
              <p className="text-body"><a href="https://wa.me/6289628127896">+62 8962 8127 896</a></p>
            </div>
            <div className="col-md-6 col-lg-3">
              <h4 className="text-light mb-4">Jelajahi</h4>
              <ul className="list-unstyled">
                <li><Link className="text-body" to="/">Beranda</Link></li>
                <li><Link className="text-body" to="/about">Tentang Kami</Link></li>
                <li><Link className="text-body" to="/activity">Aktivitas</Link></li>
                <li><Link className="text-body" to="/event">Acara</Link></li>
                <li><Link className="text-body" to="/reflections">Refleksi</Link></li>
                <li><Link className="text-body" to="/alquran">Al Quran</Link></li>
                <li><Link className="text-body" to="/prayer_time">Waktu Sholat</Link></li>
                <li><Link className="text-body" to="/qiblat">Arah Kiblat</Link></li>
                <li><Link className="text-body" to="/calendar">Kalender Hijriah</Link></li>
                <li><Link className="text-body" to="/zikir">Zikir Harian</Link></li>
                <li><Link className="text-body" to="/hadith">Hadith Harian</Link></li>
                <li><Link className="text-body" to="/zakat_cal">Kalkulator Zakat</Link></li>
              </ul>
            </div>
            <div className="col-md-6 col-lg-3">
              <h4 className="text-light mb-4">Posting Terbaru</h4>
              <div className="d-flex border-bottom border-secondary py-4">
                <img
                  src="img/blog-mini-1.jpg"
                  className="img-fluid flex-shrink-0"
                  alt="Post 1"
                />
                <div className="ps-3">
                  <p className="mb-0 text-muted">30 Agustus 2024</p>
                  <a href="#" className="text-body">Pengumuman Penting: Jadwal Sholat Baru</a>
                </div>
              </div>
              <div className="d-flex py-4">
                <img
                  src="img/blog-mini-2.jpg"
                  className="img-fluid flex-shrink-0"
                  alt="Post 2"
                />
                <div className="ps-3">
                  <p className="mb-0 text-muted">15 September 2024</p>
                  <a href="#" className="text-body">Kegiatan Terbaru di Masjid: Seminar dan Workshop</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container py-4">
          <div className="border-top border-secondary pb-4" />
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              © <Link to="#">SujudNow</Link>, 2024 -  All Rights Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
              Design by <a href="https://herdiyana256.github.io/portfolio/">Herdiyan Adam Putra</a>
            </div>
          </div>
        </div>
      </div>
      {/* Footer End */}

    </div>
  );
};

export default Reflections;
