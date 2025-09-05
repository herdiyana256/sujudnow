import React from 'react';
import { Link } from 'react-router-dom'; // Pastikan Link diimpor
import './activity.css';


const Activity = () => {
  return (
    <div>
      {/* Topbar Start */}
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
                  <a className="text-body ps-4" href="/signup">
                    <i className="fa fa-lock text-dark me-1" /> Signup/login
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <nav className="navbar navbar-light navbar-expand-lg py-3">
            <a href="/" className="navbar-brand">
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
                <Link to="/" className="nav-item nav-link active">
                  Dashboard
                </Link>
                <Link to="/about" className="nav-item nav-link">
                  Tentang
                </Link>
                <Link to="/activity" className="nav-item nav-link">
                  Aktivitas
                </Link>
               
                <Link to="/reflections" className="nav-item nav-link">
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
                    <Link to="/alquran" className="dropdown-item">
                      Al Quran
                    </Link>
                    <Link to="/prayer_time" className="dropdown-item">
                      Waktu Sholat
                    </Link>
                    <Link to="/qiblat" className="dropdown-item">
                      Arah Kiblat
                    </Link>
                    <Link to="/calendar" className="dropdown-item">
                      Kalender Hijriah
                    </Link>
                    <Link to="/zikir" className="dropdown-item">
                      Zikir Harian
                    </Link>
                    <Link to="/hadith" className="dropdown-item">
                      Hadith Harian
                    </Link>
                    <Link to="/zakat_cal" className="dropdown-item">
                      Kalkulator Zakat
                    </Link>
                    <Link to="/husna" className="dropdown-item">
                      Asma Al Husna
                    </Link>
                    <Link to="/donasi" className="dropdown-item">Donasi</Link>

                  </div>
                </div>
                <Link to="/contact" className="nav-item nav-link">
                  Kontak
                </Link>
              </div>
              <Link to="/donasi" className="btn btn-primary py-2 px-4 d-none d-xl-inline-block">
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
                <h1 className="display-1 text-dark">Aktivitas</h1>
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item">
                    <Link to="/">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item text-dark" aria-current="page">
                    Aktivitas
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Hero End */}

      {/* Main Content Start */}
<div className="container py-5">
  <h2 className="mb-4">Aktivitas Terbaru</h2>
  <div className="row">
    {/* Aktivitas 1 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Kegiatan Jumat Berkah</h4>
        <p className="text-muted">Tanggal: 15 Januari 2025</p>
        <p>Acara sosial diadakan setiap hari Jumat untuk membantu masyarakat yang membutuhkan. Bergabunglah dengan kami untuk berkontribusi.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 2 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Konferensi Teknologi Islam</h4>
        <p className="text-muted">Tanggal: 20 Januari 2025</p>
        <p>Diskusi mendalam tentang bagaimana teknologi modern dapat diintegrasikan dengan ajaran Islam.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 3 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Kajian Peradaban Islam di Era Digital</h4>
        <p className="text-muted">Tanggal: 5 Februari 2025</p>
        <p>Seminar mengenai bagaimana peradaban Islam dapat beradaptasi dengan perkembangan digital.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 4 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Webinar: Etika dan Teknologi dalam Islam</h4>
        <p className="text-muted">Tanggal: 15 Februari 2025</p>
        <p>Diskusi mengenai prinsip-prinsip etika dalam penggunaan teknologi menurut pandangan Islam.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 5 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Pelatihan Digitalisasi Masjid</h4>
        <p className="text-muted">Tanggal: 25 Februari 2025</p>
        <p>Pelatihan untuk pengurus masjid tentang bagaimana memanfaatkan teknologi digital untuk pengelolaan masjid yang lebih efisien.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 6 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Workshop Kewirausahaan dalam Islam</h4>
        <p className="text-muted">Tanggal: 10 Maret 2025</p>
        <p>Workshop tentang prinsip-prinsip kewirausahaan yang sesuai dengan ajaran Islam dan cara menerapkannya di era modern.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 7 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Konferensi Jodoh dan Keluarga Digital</h4>
        <p className="text-muted">Tanggal: 20 Maret 2025</p>
        <p>Diskusi tentang tantangan dan solusi dalam mencari jodoh dan membangun keluarga di era digital.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 8 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Seminar Peran Teknologi dalam Dakwah</h4>
        <p className="text-muted">Tanggal: 5 April 2025</p>
        <p>Seminar mengenai bagaimana teknologi dapat digunakan untuk menyebarluaskan dakwah dan pesan Islam secara efektif.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 9 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Pelatihan Digital Marketing untuk Kegiatan Islam</h4>
        <p className="text-muted">Tanggal: 20 April 2025</p>
        <p>Pelatihan tentang cara memanfaatkan digital marketing untuk mempromosikan kegiatan dan proyek berbasis Islam.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 10 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Seminar Teknologi dan Inovasi dalam Islam</h4>
        <p className="text-muted">Tanggal: 1 Mei 2025</p>
        <p>Diskusi tentang inovasi teknologi terbaru dan bagaimana Islam merespons dan beradaptasi terhadap perubahan ini.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 11 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Pelatihan Kepemimpinan Islami</h4>
        <p className="text-muted">Tanggal: 15 Mei 2025</p>
        <p>Pelatihan mengenai prinsip-prinsip kepemimpinan dalam Islam dan bagaimana menerapkannya dalam berbagai konteks.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 12 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Kajian Sejarah Peradaban Islam</h4>
        <p className="text-muted">Tanggal: 25 Mei 2025</p>
        <p>Diskusi mengenai kontribusi peradaban Islam dalam sejarah dunia dan bagaimana pelajaran tersebut masih relevan saat ini.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 13 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Diskusi Etika Digital dan Media Sosial</h4>
        <p className="text-muted">Tanggal: 10 Juni 2025</p>
        <p>Diskusi tentang etika berinteraksi di dunia digital dan media sosial berdasarkan ajaran Islam.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 14 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Program Pengembangan Pribadi Islami</h4>
        <p className="text-muted">Tanggal: 25 Juni 2025</p>
        <p>Sesi tentang pengembangan diri dan pembentukan karakter sesuai ajaran Islam.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 15 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Pelatihan Kewirausahaan Syariah</h4>
        <p className="text-muted">Tanggal: 10 Juli 2025</p>
        <p>Pelatihan mengenai prinsip-prinsip kewirausahaan yang sesuai dengan hukum syariah.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 16 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Kelas Pendidikan Keluarga Islami</h4>
        <p className="text-muted">Tanggal: 25 Juli 2025</p>
        <p>Diskusi tentang pendidikan anak dan hubungan keluarga menurut ajaran Islam.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 17 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Pelatihan Berbicara di Depan Umum</h4>
        <p className="text-muted">Tanggal: 10 Agustus 2025</p>
        <p>Pelatihan keterampilan berbicara di depan umum dengan pendekatan berbasis Islam.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 18 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Diskusi Tantangan Sosial dan Solusi dalam Islam</h4>
        <p className="text-muted">Tanggal: 25 Agustus 2025</p>
        <p>Diskusi mengenai tantangan sosial kontemporer dan solusi berdasarkan ajaran Islam.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 19 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Pelatihan Dzikir dan Doa</h4>
        <p className="text-muted">Tanggal: 10 September 2025</p>
        <p>Pelatihan tentang teknik dan makna doa serta dzikir dalam Islam.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
    {/* Aktivitas 20 */}
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="activity-item p-4 border rounded">
        <h4 className="mb-3">Sesi Motivasi dan Inspirasi Islami</h4>
        <p className="text-muted">Tanggal: 25 September 2025</p>
        <p>Motivasi dan inspirasi berdasarkan ajaran Islam untuk meningkatkan semangat dan keberanian.</p>
        <Link to="/event-details" className="btn btn-primary">Lihat Detail</Link>
      </div>
    </div>
  </div>
</div>
{/* Main Content End */}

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
        © <a href="#">SujudNow</a>, 2024 -  All Rights Reserved..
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

export default Activity;
