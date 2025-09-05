import React from 'react';
import { Link } from 'react-router-dom'; // Pastikan Link diimpor

const Contact = () => {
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
              <a href="#" className="text-secondary">
                <span>+62 896 2812 7896</span>
              </a>
            </div>
            <div className="h-100 d-inline-flex align-items-center">
              <span className="far fa-envelope me-2 text-dark" />
              <a href="#" className="text-secondary">
                <span>herdiyanitdev@gmail.com</span>
              </a>
            </div>
          </div>
          <div className="col-lg-5 text-end">
            <div className="h-100 d-inline-flex align-items-center">
              <span className="text-body">Follow Us:</span>
              <a className="text-dark px-2" href="">
                <i className="fab fa-facebook-f" />
              </a>
              <a className="text-dark px-2" href="">
                <i className="fab fa-twitter" />
              </a>
              <a className="text-dark px-2" href="">
                <i className="fab fa-linkedin-in" />
              </a>
              <a className="text-dark px-2" href="">
                <i className="fab fa-instagram" />
              </a>
              <a className="text-body ps-4" href="">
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
                <Link to="/" className="nav-item nav-link active"> {/* Ganti a dengan Link */}
                  Dashboard
                </Link>
                <Link to="/about" className="nav-item nav-link"> {/* Ganti a dengan Link */}
                  Tentang
                </Link>
                <Link to="/activity" className="nav-item nav-link"> {/* Ganti a dengan Link */}
                  Aktivitas
                </Link>
                
                <Link to="/reflections" className="nav-item nav-link"> {/* Ganti a dengan Link */}
                  Refleksi
                </Link>
                <div className="nav-item dropdown">
                  <a
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-bs-toggle="dropdown"
                  >
                    Menu
                  </a>
                  <div className="dropdown-menu m-0 rounded-0">
                  <Link to="/alquran" className="dropdown-item"> {/* Ganti a dengan Link */}
                      Al Quran
                    </Link>
                    <Link to="/prayer_time" className="dropdown-item"> {/* Ganti a dengan Link */}
                      Waktu Sholat
                    </Link>
                    <Link to="/Qiblat" className="dropdown-item"> {/* Ganti a dengan Link */}
                      Arah Kiblat
                    </Link>
                   
                    <Link to="/calendar" className="dropdown-item"> {/* Ganti a dengan Link */}
                      Kalender Hijriah
                    </Link>
                    <Link to="/zikir" className="dropdown-item"> {/* Ganti a dengan Link */}
                      Zikir Harian
                    </Link>
                    <Link to="/hadith" className="dropdown-item"> {/* Ganti a dengan Link */}
                      Hadith Harian
                    </Link>

                    <Link to="/zakat_cal" className="dropdown-item"> {/* Ganti a dengan Link */}
                      Kalkulator Zakat
                    </Link>

                    <Link to="/husna" className="dropdown-item"> {/* Ganti a dengan Link */}
                      Asma Al Husna
                    </Link>
                    <Link to="/donasi" className="dropdown-item">Donasi</Link>

                  </div>
                </div>
                <Link to="/contact" className="nav-item nav-link"> {/* Ganti a dengan Link */}
                  Kontak
                </Link>
              </div>
              <Link to="/donasi" className="btn btn-primary py-2 px-4 d-none d-xl-inline-block"> {/* Ganti a dengan Link */}
                Donasi
              </Link>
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
            <h1 className="display-1 text-dark">Kontak</h1>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a href="#">Dashboard</a>
              </li>
              {/* <li className="breadcrumb-item">
                <a href="#">Pages</a>
              </li> */}
              <li className="breadcrumb-item text-dark" aria-current="page">
                Kontak
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Hero End */}
  {/* Contact Start */}
  <div className="container-fluid contact py-5">
      <div className="container py-5">
        <div
          className="text-center mx-auto mb-5 wow fadeIn"
          data-wow-delay="0.1s"
          style={{ maxWidth: 700 }}
        >
          <p className="fs-5 text-uppercase text-primary">Hubungi Kami</p>
          <h1 className="display-3">Kontak untuk Pertanyaan</h1>
          <p className="mb-0">
            SujudNow adalah aplikasi mobile yang dirancang untuk mendukung kebutuhan spiritual Anda sehari-hari. Kami menyediakan berbagai fitur seperti jadwal sholat, pembelajaran agama, dan informasi lokasi masjid. Jika Anda memiliki pertanyaan atau butuh bantuan lebih lanjut mengenai aplikasi kami, silakan gunakan formulir kontak di bawah ini. Kami siap membantu Anda!
          </p>
        </div>
        <div className="row g-4 wow fadeIn" data-wow-delay="0.3s">
          <div className="col-sm-6">
            <input
              type="text"
              className="form-control bg-transparent p-3"
              placeholder="Nama Anda"
            />
          </div>
          <div className="col-sm-6">
            <input
              type="email"
              className="form-control bg-transparent p-3"
              placeholder="Email Anda"
            />
          </div>
          <div className="col-12">
            <input
              type="text"
              className="form-control bg-transparent p-3"
              placeholder="Subjek"
            />
          </div>
          <div className="col-12">
            <textarea
              className="w-100 form-control bg-transparent p-3"
              rows={6}
              cols={10}
              placeholder="Pesan Anda"
              defaultValue={""}
            />
          </div>
          <div className="col-12 text-center">
            <button className="btn btn-primary border-0 py-3 px-5" type="button">
              Kirim Pesan
            </button>
          </div>
        </div>
      </div>
    </div>
  {/* Contact Start */}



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
          <li><a className="text-body" href="/">Beranda</a></li>
          <li><a className="text-body" href="/about">Tentang Kami</a></li>
          <li><a className="text-body" href="/activity">Aktivitas</a></li>
          <li><a className="text-body" href="/event">Acara</a></li>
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
        © <a href="#">SujudNow</a>, 2024 -  All Rights Reserved..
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

export default Contact;