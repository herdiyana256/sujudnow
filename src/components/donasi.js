import React from 'react';
import { Link } from 'react-router-dom'; // Pastikan Link diimpor

const Donasi = () => {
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
            <a href="index.html" className="navbar-brand">
              <h1 className="mb-0">
                Sujud<span className="text-primary">Now</span>{" "}
              </h1>
            </a>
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
                  <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Menu</a>
                  <div className="dropdown-menu m-0 rounded-0">
                    <Link to="/alquran" className="dropdown-item">Al Quran</Link>
                    <Link to="/prayer_time" className="dropdown-item">Waktu Sholat</Link>
                    <Link to="/Qiblat" className="dropdown-item">Arah Kiblat</Link>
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
                <h1 className="display-1 text-dark">Donasi</h1>
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item">
                    <a href="#">Dashboard</a>
                  </li>
                  <li className="breadcrumb-item text-dark" aria-current="page">
                    Donasi
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Hero End */}

   {/* Donation Details Start */}
<div className="container py-5">
  <div className="row">
    <div className="col-12 mb-4">
      <h2 className="text-center mb-4">Bagaimana Anda Mendukung SujudNow</h2>
      <p className="text-center mb-4">
        SujudNow adalah aplikasi yang dirancang untuk memudahkan Anda dalam menjalankan rutinitas spiritual sehari-hari. Dengan berbagai fitur, kami terus berupaya untuk meningkatkan aplikasi ini. Berikut adalah cara-cara Anda dapat mendukung pengembangan SujudNow.
      </p>
      <p className="text-center mb-4">
        Terima kasih banyak kepada Anda semua yang telah berpartisipasi dan mendukung kami. Dukungan Anda sangat berarti bagi kami untuk terus mengembangkan dan meningkatkan kualitas SujudNow. Semoga Allah membalas kebaikan Anda dengan pahala yang berlimpah. 
      </p>
    </div>

    {/* Card for Dana and Gopay */}
    <div className="col-md-6 mb-4">
      <div className="card border-primary">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Donasi Melalui Dana dan Gopay</h5>
        </div>
        <div className="card-body">
          <p className="card-text">Jika Anda ingin menggunakan Dana atau Gopay, silakan ikuti petunjuk berikut:</p>
          <ul className="list-unstyled">
            <li><strong>Dana/Gopay:</strong> 089628127896</li>
            <li><strong>Atas Nama:</strong> Herdiyan Adam Putra</li>
          </ul>
          <p className="card-text">
            <strong>Harap sertakan informasi berikut saat mengirimkan donasi:</strong>
          </p>
          <ul className="list-unstyled">
            <li><strong>Nama:</strong> [Nama Anda]</li>
            <li><strong>Jumlah Donasi:</strong> [Jumlah Donasi]</li>
            <li><strong>Metode Pembayaran:</strong> Dana atau Gopay</li>
          </ul>
          <p className="card-text">
            Jika Anda ingin mendapatkan konfirmasi, mohon kirimkan bukti donasi melalui email ke{' '}
            <a href="mailto:herdiyanitdev@gmail.com" className="text-primary">herdiyanitdev@gmail.com</a>.
          </p>
        </div>
      </div>
    </div>

    {/* Card for PayPal Donation */}
    <div className="col-md-6 mb-4">
      <div className="card border-success">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">Donasi Melalui PayPal</h5>
        </div>
        <div className="card-body">
          <p className="card-text">Jika Anda ingin menggunakan PayPal, klik tombol di bawah ini untuk menyelesaikan donasi:</p>
          <a href="https://paypal.me/herdiya" className="btn btn-success" target="_blank" rel="noopener noreferrer">
            Donate via PayPal
          </a>
        </div>
      </div>
    </div>
  </div>
</div>
{/* Donation Details End */}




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
            Langganan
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
        <a href="/donasi" className="btn btn-primary py-2 px-4" target="_blank">
          Donasi Sekarang
        </a>
      </div>
      <div className="col-md-6 col-lg-3">
        <h4 className="text-light mb-4">Kontak Kami</h4>
        <p className="text-secondary mb-1">Telepon:</p>
        <p className="text-body"><a href="https://wa.me/6289628127896">+62 8962 8127 896</a></p>
      </div>
      <div className="col-md-6 col-lg-3">
        <h4 className="text-light mb-4">Jelajahi</h4>
        <ul className="list-unstyled">
          <li><a className="text-body" href="/">Beranda</a></li>
          <li><a className="text-body" href="/about">Tentang Kami</a></li>
          <li><a className="text-body" href="/activity">Aktivitas</a></li>
          <li><a className="text-body" href="/reflections">Refleksi</a></li>
          <li><a className="text-body" href="/alquran">Al Quran</a></li>
          <li><a className="text-body" href="/prayer_time">Waktu Sholat</a></li>
          <li><a className="text-body" href="/qiblat">Arah Kiblat</a></li>
          <li><a className="text-body" href="/calendar">Kalender Hijriah</a></li>
          <li><a className="text-body" href="/zikir">Zikir Harian</a></li>
          <li><a className="text-body" href="/hadith">Hadith Harian</a></li>
          <li><a className="text-body" href="/zakat_cal">Kalkulator Zakat</a></li>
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
        © <a href="#">SujudNow</a>, 2024 -  All Rights Reserved.
      </div>
      <div className="col-md-6 text-center text-md-end">
        Design by <a href="https://herdiyana256.github.io/porfolio/">Herdiyan Adam Putra</a>
      </div>
    </div>
  </div>
</div>
{/* Footer End */}
    </div>
  );
};

export default Donasi;
