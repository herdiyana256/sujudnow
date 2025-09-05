import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import './qiblat.css';
import kabahImg from '../img/kabaah.png';

const Qiblat = () => {
  const [direction, setDirection] = useState(null);
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [error, setError] = useState(null);
  const [address, setAddress] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [deviceOrientation, setDeviceOrientation] = useState(0);

  const handleAddressChange = async (e) => {
    const query = e.target.value;
    setAddress(query);
    if (query.length > 2) {
      try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`);
        const data = await response.json();
        setSuggestions(data);
      } catch (error) {
        console.error('Error fetching address suggestions:', error);
      }
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (place) => {
    setAddress(place.display_name);
    setLatitude(place.lat);
    setLongitude(place.lon);
    setSuggestions([]);
  };

  const fetchCoordinatesFromAddress = async (address) => {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`);
      const data = await response.json();
      if (data.length > 0) {
        setLatitude(data[0].lat);
        setLongitude(data[0].lon);
      } else {
        Swal.fire({
          title: 'Error',
          text: 'Tidak dapat menemukan lokasi untuk alamat tersebut.',
          icon: 'error',
        });
      }
    } catch (error) {
      setError('Error mendapatkan koordinat dari alamat.');
    }
  };

  useEffect(() => {
    if (latitude && longitude) {
      const fetchDirection = async () => {
        try {
          const response = await fetch(`https://api.aladhan.com/v1/qibla/${latitude}/${longitude}`);
          const data = await response.json();
          if (data && data.data && data.data.direction) {
            setDirection(data.data.direction);
          } else {
            setError("Data yang diterima dari API tidak valid.");
          }
        } catch (error) {
          setError(`Error fetching qibla direction: ${error.message}`);
        }
      };

      fetchDirection();
    }
  }, [latitude, longitude]);

  useEffect(() => {
    const handleOrientation = (event) => {
      const compass = event.alpha;
      setDeviceOrientation(compass);
    };

    if (window.DeviceOrientationEvent) {
      window.addEventListener("deviceorientation", handleOrientation, true);

      return () => {
        window.removeEventListener("deviceorientation", handleOrientation, true);
      };
    }
  }, []);

  const startCompass = () => {
    if (!direction || !latitude || !longitude) {
      Swal.fire({
        title: 'Error',
        text: 'Mohon masukkan alamat dan cari arah kiblat terlebih dahulu.',
        icon: 'error',
      });
      return;
    }

    Swal.fire({
      title: 'Memeriksa Arah Kiblat',
      text: `Arah kiblat adalah ${direction ? direction.toFixed(2) : 'tidak tersedia'} derajat. Lokasi Anda: [Lat: ${latitude}, Lon: ${longitude}]`,
      icon: 'info',
      confirmButtonText: 'OK'
    }).then(() => {
      const tolerance = 15;
      const difference = Math.abs(deviceOrientation - direction);

      if (difference < tolerance || difference > 360 - tolerance) {
        Swal.fire({
          title: 'Kiblat Sesuai!',
          text: `Arah kiblat sudah sesuai. Lokasi Anda: [Lat: ${latitude}, Lon: ${longitude}]`,
          icon: 'success',
        });
      } else {
        Swal.fire({
          title: 'Kiblat Tidak Sesuai!',
          text: `Arah kiblat tidak sesuai. Arah kiblat adalah ${direction.toFixed(2)} derajat. Lokasi Anda: [Lat: ${latitude}, Lon: ${longitude}]`,
          icon: 'warning',
          footer: `
            <a href="https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}" target="_blank">Lihat di Google Maps</a> |
            <a href="https://qiblafinder.withgoogle.com/intl/en/desktop" target="_blank">Kunjungi Qibla Finder</a>
          `,
          confirmButtonText: 'OK',
        });
      }
    });
  };

  const findQibla = () => {
    if (!address) {
      Swal.fire({
        title: 'Error',
        text: 'Mohon masukkan alamat.',
        icon: 'error',
      });
      return;
    }

    fetchCoordinatesFromAddress(address);
  };

  const handleKaabahClick = () => {
    Swal.fire({
      title: 'Informasi Ka\'bah',
      text: `Ka'bah terletak di Mekkah, Arab Saudi.\nKoordinat: Lat: 21.4225, Lon: 39.8262\nArah Kiblat: ${direction ? direction.toFixed(2) : 'tidak tersedia'} derajat.`,
      icon: 'info',
      confirmButtonText: 'OK'
    });
  };

  const handlePointerClick = () => {
    Swal.fire({
      title: 'Informasi Kompas',
      text: `Arah kiblat saat ini: ${direction ? direction.toFixed(2) : 'tidak tersedia'} derajat\nLokasi Anda: [Lat: ${latitude}, Lon: ${longitude}]`,
      icon: 'info',
      confirmButtonText: 'OK'
    });
  };

  return (
    <div className="qiblat-page">
      {/* Topbar Start */}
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
                    <Link to="/Qiblat" className="dropdown-item">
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
                    <Link to="/donasi" className="dropdown-item">Donasi</Link>

                    <Link to="/husna" className="dropdown-item">Asma Al Husna</Link>

                  </div>
                </div>
                <Link to="/contact" className="nav-item nav-link">
                  Kontak
                </Link>
              </div>
              <Link
                to="/donasi"
                className="btn btn-primary py-2 px-4 d-none d-xl-inline-block"
              >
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
                <h1 className="display-1 text-dark">Arah Kiblat</h1>
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item">
                    <Link to="#">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item text-dark" aria-current="page">
                    Arah Kiblat
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Hero End */}

   
     {/* Main Content Start */}
     <div className="qiblat-container">
      <div className="card">
        <h2>Arah Kiblat</h2>
        <div className="address-input-container">
          <input
            type="text"
            placeholder="Masukkan alamat Anda"
            className="address-input"
            value={address}
            onChange={handleAddressChange}
          />
          {suggestions.length > 0 && (
            <ul className="suggestions-list">
              {suggestions.map((place) => (
                <li key={place.place_id} onClick={() => handleSuggestionClick(place)}>
                  {place.display_name}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button className="find-btn" onClick={findQibla}>Cari Arah Kiblat</button>
        <div className="compass">
          <div className="compass-circle">
            <div
              className="kaabah-image"
              style={{
                transform: `rotate(${direction ? -direction : 0}deg)`,
              }}
              onClick={handleKaabahClick}
            >
              <img src={kabahImg} alt="Ka'bah" className="kaabah-image-inner" />
            </div>
          </div>
          <div
            className="my-point"
            style={{ transform: `rotate(${deviceOrientation || 0}deg)` }}
            onClick={handlePointerClick}
          ></div>
          <div className="device-orientation-indicator" style={{ transform: `rotate(${-deviceOrientation}deg)` }}></div>
        </div>
        <button className="start-btn" onClick={startCompass}>Mulai Kompas</button>
      </div>

      {/* Kartu Informasi */}
      <div className="info-card">
        <h2>Cara Penggunaan Kompas Kiblat</h2>
        <p>
          1. Masukkan alamat Anda di kotak input di atas dan tekan "Cari Arah Kiblat".<br />
          2. Setelah mendapatkan arah kiblat, Anda dapat menggunakan kompas di bawah untuk memeriksa apakah arah Anda sesuai dengan arah kiblat yang dihitung.<br />
          3. Tekan tombol "Mulai Kompas" untuk memulai kompas.<br />
          4. Arah kiblat saat ini akan ditunjukkan oleh pointer merah pada kompas.<br />
          5. Anda bisa melihat informasi lebih lanjut dengan mengklik pada gambar Ka'bah atau pointer kompas.
        </p>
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
        Design by <a href="https://herdiyana256.github.io/porfolio/">Herdiyan Adam Putra</a>
      </div>
    </div>
  </div>
</div>
{/* Footer End */}
    </div>
  );
};

export default Qiblat;
