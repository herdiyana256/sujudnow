import React from 'react';
import { Link } from 'react-router-dom'; // Pastikan Link diimpor

const About = () => {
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
                  <a href="mailto:herdiyanitdev@gmail.com" className="text-secondary">
                  <span>herdiyanitdev@gmail.com</span>
                  </a>
                </div>
              </div>
              <div className="col-lg-5 text-end">
                <div className="h-100 d-inline-flex align-items-center">
                  <span className="text-body">Follow Us:</span>
                  <a className="text-dark px-2" href="#">
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a className="text-dark px-2" href="#">
                    <i className="fab fa-twitter" />
                  </a>
                  <a className="text-dark px-2" href="#">
                    <i className="fab fa-linkedin-in" />
                  </a>
                  <a className="text-dark px-2" href="#">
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
            <Link to="/" className="navbar-brand"> {/* Ganti a dengan Link */}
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
                    <Link to="/qiblat" className="dropdown-item"> {/* Ganti a dengan Link */}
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
                    <Link to="/husna" className="dropdown-item">Asma Al Husna</Link>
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
            <h1 className="display-1 text-dark">Tentang Kami</h1>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a href="/">Dasboard</a>
              </li>
              {/* <li className="breadcrumb-item">
                <a href="#">Pages</a>
              </li> */}
              <li className="breadcrumb-item text-dark" aria-current="page">
                Tentang
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Hero End */}
 {/* About Start */}
 <div className="container-fluid about py-5">
        <div className="container py-5">
          <div className="row g-5 mb-5">
            <div className="col-xl-6">
              <div className="row g-4">
                <div className="col-6">
                  <img
                    src="img/about-1.jpg"
                    className="img-fluid h-100 wow zoomIn"
                    data-wow-delay="0.1s"
                    alt="SujudNow Features"
                  />
                </div>
                <div className="col-6">
                  <img
                    src="img/about-2.jpg"
                    className="img-fluid pb-3 wow zoomIn"
                    data-wow-delay="0.1s"
                    alt="SujudNow Features"
                  />
                  <img
                    src="img/about-3.jpg"
                    className="img-fluid pt-3 wow zoomIn"
                    data-wow-delay="0.1s"
                    alt="SujudNow Features"
                  />
                </div>
              </div>
            </div>
            <div className="col-xl-6 wow fadeIn" data-wow-delay="0.5s">
              <p className="fs-5 text-uppercase text-primary">Tentang SujudNow</p>
              <h1 className="display-5 pb-4 m-0">
                Aplikasi Spiritual Lengkap untuk Kebutuhan Harian Anda
              </h1>
              <p className="pb-4">
                SujudNow adalah aplikasi yang dirancang untuk mendukung rutinitas spiritual sehari-hari Anda. Aplikasi ini mencakup berbagai fitur penting seperti jadwal sholat, panduan doa, Hadith, dan Al Quran. Kami berkomitmen untuk menyediakan alat yang memudahkan Anda dalam beribadah dan menjaga kedekatan dengan Allah SWT.
              </p>
              <div className="row g-4 mb-4">
                <div className="col-md-6">
                  <div className="ps-3 d-flex align-items-center justify-content-start">
                    <span className="bg-primary btn-md-square rounded-circle mt-4 me-2">
                      <i className="fa fa-book text-dark fa-4x mb-5 pb-2" />
                    </span>
                    <div className="ms-4">
                      <h5>Al Quran</h5>
                      <p>Akses Al Quran secara langsung dan mudah dengan terjemahan.</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="ps-3 d-flex align-items-center justify-content-start">
                    <span className="bg-primary btn-md-square rounded-circle mt-4 me-2">
                      <i className="fa fa-calendar text-dark fa-4x mb-5 pb-2" />
                    </span>
                    <div className="ms-4">
                      <h5>Waktu Sholat</h5>
                      <p>Jadwal sholat harian yang disesuaikan dengan lokasi Anda.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-light p-3 mb-4">
                <div className="row align-items-center justify-content-center">
                  <div className="col-3">
                    <img
                      src="img/about-child.jpg"
                      className="img-fluid rounded-circle"
                      alt="Support"
                    />
                  </div>
                  <div className="col-6">
                    <p className="mb-0">
                      Dengan SujudNow, Anda tidak hanya mendapatkan jadwal sholat, tetapi juga panduan lengkap untuk Zikir Harian, Hadith Harian, dan Kalkulator Zakat.
                    </p>
                  </div>
                  {/* <div className="col-3">
                    <h2 className="mb-0 text-primary text-center">$20,46</h2>
                    <h5 className="mb-0 text-center">Raised</h5>
                  </div> */}
                </div>
              </div>
              <div className="row g-2">
                <div className="col-md-6">
                  <p className="mb-2">
                    <i className="fa fa-check text-primary me-3" />
                    Al Quran Digital
                  </p>
                  <p className="mb-0">
                    <i className="fa fa-check text-primary me-3" />
                    Waktu Sholat Akurat
                  </p>
                </div>
                <div className="col-md-6">
                  <p className="mb-2">
                    <i className="fa fa-check text-primary me-3" />
                    Arah Kiblat
                  </p>
                  <p className="mb-0">
                    <i className="fa fa-check text-primary me-3" />
                    Kalender Hijriah
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div
            className="container text-center bg-primary py-5 wow fadeIn"
            data-wow-delay="0.1s"
          >
            <div className="row g-4 align-items-center">
              <div className="col-lg-2">
                <i className="fa fa-mosque fa-5x text-white" />
              </div>
              <div className="col-lg-7 text-center text-lg-start">
                <h1 className="mb-0">
                  Temukan Semua Kebutuhan Spiritual Anda di SujudNow
                </h1>
              </div>
              <div className="col-lg-3">
                <a href="" className="btn btn-light py-2 px-4">
                  Pelajari Lebih Lanjut
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}
      {/* Team Start */}
      <div className="container-fluid team py-5">
        <div className="container py-5">
          <div
            className="text-center mx-auto mb-5 wow fadeIn"
            data-wow-delay="0.1s"
            style={{ maxWidth: 700 }}
          >
            <p className="fs-5 text-uppercase text-primary">Tim Kami</p>
            <h1 className="display-3">Temui Tim Pengembang Kami</h1>
          </div>
          <div className="row g-5">
            <div className="col-lg-4 col-xl-5">
              <div className="team-img wow zoomIn" data-wow-delay="0.1s">
                <img src="img/ADAM_O.png" className="img-fluid" alt="Team Member" />
              </div>
            </div>
            <div className="col-lg-8 col-xl-7">
              <div className="team-item wow fadeIn" data-wow-delay="0.1s">
                <h1>Herdiyan Adam Putra</h1>
                <h5 className="fw-normal fst-italic text-primary mb-4">
                  CEO & Founder
                </h5>
                <p className="mb-4">
                <b>Herdiyan Adam Putra</b> adalah pendiri SujudNow dan memiliki visi untuk membuat aplikasi spiritual yang mudah diakses dan berguna bagi semua umat Muslim. Dengan latar belakang teknologi, Herdiyan memimpin tim untuk menciptakan solusi yang inovatif dan relevan.

</p>
                <div className="team-icon d-flex pb-4 mb-4 border-bottom border-primary">
                  <a className="btn btn-primary btn-lg-square me-2" href="">
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a className="btn btn-primary btn-lg-square me-2" href="">
                    <i className="fab fa-twitter" />
                  </a>
                  <a href="#" className="btn btn-primary btn-lg-square me-2">
                    <i className="fab fa-instagram" />
                  </a>
                  <a href="https://www.linkedin.com/in/herdiyan-adam-putra/" target='_blank' className="btn btn-primary btn-lg-square">
                    <i className="fab fa-linkedin-in" />
                  </a>
                </div>
              </div>
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="team-item wow zoomIn" data-wow-delay="0.2s">
                    <img src="img/team-2.jpg" className="img-fluid w-100" alt="Team Member" />
                    <div className="team-content text-dark text-center py-3">
                      <div className="team-content-inner">
                        <h5 className="mb-0">Faisal Abdullah </h5>
                        <p className="text-dark">Product Manager</p>
                        <div className="team-icon d-flex align-items-center justify-content-center">
                          <a className="btn btn-primary btn-sm-square me-2" href="">
                            <i className="fab fa-facebook-f" />
                          </a>
                          <a className="btn btn-primary btn-sm-square me-2" href="">
                            <i className="fab fa-twitter" />
                          </a>
                          <a href="#" className="btn btn-primary btn-sm-square me-2">
                            <i className="fab fa-instagram" />
                          </a>
                          <a href="#" className="btn btn-primary btn-sm-square">
                            <i className="fab fa-linkedin-in" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="team-item wow zoomIn" data-wow-delay="0.4s">
                    <img src="img/team-3.jpg" className="img-fluid w-100" alt="Team Member" />
                    <div className="team-content text-dark text-center py-3">
                      <div className="team-content-inner">
                        <h5 className="mb-0">Rami Khalid</h5>
                        <p className="text-dark">Lead Developer</p>
                        <div className="team-icon d-flex align-items-center justify-content-center">
                          <a className="btn btn-primary btn-sm-square me-2" href="">
                            <i className="fab fa-facebook-f" />
                          </a>
                          <a className="btn btn-primary btn-sm-square me-2" href="">
                            <i className="fab fa-twitter" />
                          </a>
                          <a href="#" className="btn btn-primary btn-sm-square me-2">
                            <i className="fab fa-instagram" />
                          </a>
                          <a href="#" className="btn btn-primary btn-sm-square">
                            <i className="fab fa-linkedin-in" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="team-item wow zoomIn" data-wow-delay="0.6s">
                    <img src="img/team-4.jpg" className="img-fluid w-100" alt="Team Member" />
                    <div className="team-content text-dark text-center py-3">
                      <div className="team-content-inner">
                        <h5 className="mb-0">Rashid Muqarrib </h5>
                        <p className="text-dark">Marketing Specialist</p>
                        <div className="team-icon d-flex align-items-center justify-content-center">
                          <a className="btn btn-primary btn-sm-square me-2" href="">
                            <i className="fab fa-facebook-f" />
                          </a>
                          <a className="btn btn-primary btn-sm-square me-2" href="">
                            <i className="fab fa-twitter" />
                          </a>
                          <a href="#" className="btn btn-primary btn-sm-square me-2">
                            <i className="fab fa-instagram" />
                          </a>
                          <a href="#" className="btn btn-primary btn-sm-square">
                            <i className="fab fa-linkedin-in" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Team End */}
  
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
        Desain Oleh <a href="https://herdiyana256.github.io/porfolio/">Herdiyan Adam Putra</a>
      </div>
    </div>
  </div>
</div>
{/* Footer End */}
    </div>
  );
};

export default About;