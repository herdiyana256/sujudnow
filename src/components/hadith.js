import React, { useState, useEffect } from 'react';
import { CSVLink } from 'react-csv';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Link } from 'react-router-dom'; // <-- Tambahkan impor ini
import './Hadith.css';

const Hadith = ({ edition = 'eng-abudawud', hadithNo = null, sectionNo = null }) => {
  const [hadiths, setHadiths] = useState([]);
  const [filteredHadiths, setFilteredHadiths] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHadiths = async () => {
      try {
        let url = '';
        if (hadithNo) {
          url = `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${edition}/${hadithNo}.json`;
        } else if (sectionNo) {
          url = `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${edition}/sections/${sectionNo}.json`;
        } else {
          url = `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${edition}.json`;
        }

        const response = await fetch(url);

        if (!response.ok) {
          if (response.status === 429) {
            throw new Error('Rate limit exceeded');
          }
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        if (data.hadiths && data.hadiths.length > 0) {
          setHadiths(data.hadiths);
          setFilteredHadiths(data.hadiths);
        } else {
          throw new Error('No hadith data found');
        }

        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchHadiths();
  }, [edition, hadithNo, sectionNo]);

  useEffect(() => {
    const results = hadiths.filter(hadith =>
      hadith.text.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredHadiths(results);
  }, [searchQuery, hadiths]);

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredHadiths.map(h => ({
      'Hadith Number': h.hadithnumber,
      'Text': h.text,
      'Book': h.reference.book,
      'Hadith Reference': h.reference.hadith,
      'Grades': h.grades.map(g => `${g.name}: ${g.grade}`).join('; ')
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Hadith');
    XLSX.writeFile(wb, 'hadith_data.xlsx');
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.autoTable({
      head: [['Hadith Number', 'Text', 'Book', 'Hadith Reference', 'Grades']],
      body: filteredHadiths.map(h => [
        h.hadithnumber,
        h.text,
        h.reference.book,
        h.reference.hadith,
        h.grades.map(g => `${g.name}: ${g.grade}`).join('; ')
      ])
    });
    doc.save('hadith_data.pdf');
  };

  const toggleDetails = (index) => {
    setFilteredHadiths(filteredHadiths.map((hadith, i) => i === index ? { ...hadith, showDetails: !hadith.showDetails } : hadith));
  };

  const shareHadith = (hadith) => {
    const url = `${window.location.href}#${encodeURIComponent(hadith.text)}`;
    const shareText = `Baca hadith: "${hadith.text}" di tautan berikut: ${url}`;

    if (navigator.share) {
      navigator.share({
        title: 'Hadith',
        text: shareText,
        url
      }).catch(console.error);
    } else {
      alert(`Fitur share tidak didukung di browser ini. Silakan salin tautan berikut: ${url}`);
    }
  };

  const toggleLove = (index) => {
    setFilteredHadiths(filteredHadiths.map((hadith, i) => {
      if (i === index) {
        hadith.loved = !hadith.loved;
        hadith.likes = hadith.loved ? (hadith.likes || 0) + 1 : (hadith.likes || 1) - 1;
      }
      return hadith;
    }));
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Failed to fetch hadith. Error: {error}</div>;

  return (
    <>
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
                    <Link to="/husna" className="dropdown-item">Asma Al Husna</Link>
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
                <h1 className="display-1 text-dark">Hadith Harian</h1>
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item">
                    <a href="#">Dashboard</a>
                  </li>
                  <li className="breadcrumb-item text-dark" aria-current="page">
                    Hadith Harian
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Hero End */}

      {/* Main Content */}
      <div className="container my-5">
        <h1 className="text-center mb-4">Hadith Harian - حديث اليومي </h1>

        {/* Search Input */}
        <div className="input-group mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Cari hadith..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => setSearchQuery(searchQuery)}>Cari</button>
        </div>

        {/* Export Buttons */}
        <div className="mb-4">
          <CSVLink
            data={filteredHadiths.map(h => ({
              'Hadith Number': h.hadithnumber,
              'Text': h.text,
              'Book': h.reference.book,
              'Hadith Reference': h.reference.hadith,
              'Grades': h.grades.map(g => `${g.name}: ${g.grade}`).join('; ')
            }))}
            filename="hadith_data.csv"
            className="btn btn-primary me-2"
          >
            Ekspor ke CSV
          </CSVLink>
          <button className="btn btn-success me-2" onClick={exportToExcel}>Ekspor ke Excel</button>
          <button className="btn btn-danger" onClick={exportToPDF}>Ekspor ke PDF</button>
        </div>

        {/* Hadith List */}
        <div className="card-container">
          {filteredHadiths.length > 0 ? (
            filteredHadiths.map((hadith, index) => (
              <div className={`card ${index % 2 === 0 ? 'border-blue' : 'border-green'}`} key={hadith.hadithnumber} onClick={() => toggleDetails(index)}>
                <div className="card-body">
                  <h5 className="card-title">Nomor Hadith: {hadith.hadithnumber}</h5>
                  <p className="card-text"><strong>Teks:</strong> {hadith.text || 'Teks tidak tersedia'}</p>
                  {hadith.showDetails && (
                    <>
                      <p className="card-text"><strong>Sumber:</strong> Buku: {hadith.reference.book || 'N/A'}, Hadith: {hadith.reference.hadith || 'N/A'}</p>
                      <p className="card-text">
                        <strong>Klasifikasi:</strong>
                        {hadith.grades && hadith.grades.map((grade, i) => (
                          <span key={i}>{grade.name}: {grade.grade}<br /></span>
                        )) || 'Klasifikasi tidak tersedia'}
                      </p>
                      <div className="card-details">
                        <button className="btn btn-warning" onClick={(e) => { e.stopPropagation(); shareHadith(hadith); }}>Share</button>
                        <button className={`btn btn-love ${hadith.loved ? 'loved' : ''}`} onClick={(e) => { e.stopPropagation(); toggleLove(index); }}>
                          ♥ {hadith.likes || 0}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p>Tidak ada data hadith ditemukan.</p>
          )}
        </div>
      </div>

      {/* Footer Start */}
      <div className="container-fluid footer pt-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-5">
          <div className="row py-5">
            <div className="col-lg-7">
              <h1 className="text-light mb-0">Subscribe our newsletter</h1>
              <p className="text-secondary">Get the latest news and other tips</p>
            </div>
            <div className="col-lg-5">
              <div className="position-relative mx-auto">
                <input
                  className="form-control border-0 w-100 py-3 ps-4 pe-5"
                  type="text"
                  placeholder="Your email"
                />
                <button
                  type="button"
                  className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2"
                >
                  Subscribe
                </button>
              </div>
            </div>
            <div className="col-12">
              <div className="border-top border-secondary" />
            </div>
          </div>
          <div className="row g-4 footer-inner">
            <div className="col-lg-3 col-md-6">
              <h5 className="text-light mb-4">Get In Touch</h5>
              <p className="text-secondary">
                <i className="fa fa-map-marker-alt me-3" /> 123 Street, City, Country
              </p>
              <p className="text-secondary">
                <i className="fa fa-phone-alt me-3" /> +123 456 7890
              </p>
              <p className="text-secondary">
                <i className="fa fa-envelope me-3" /> info@example.com
              </p>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5 className="text-light mb-4">Quick Links</h5>
              <a className="btn btn-link" href="#">Home</a>
              <a className="btn btn-link" href="#">About</a>
              <a className="btn btn-link" href="#">Services</a>
              <a className="btn btn-link" href="#">Contact</a>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5 className="text-light mb-4">Our Services</h5>
              <a className="btn btn-link" href="#">Web Design</a>
              <a className="btn btn-link" href="#">Graphic Design</a>
              <a className="btn btn-link" href="#">SEO</a>
              <a className="btn btn-link" href="#">Marketing</a>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5 className="text-light mb-4">Follow Us</h5>
              <a className="btn btn-link" href="#">
                <i className="fab fa-facebook-f me-2" /> Facebook
              </a>
              <a className="btn btn-link" href="#">
                <i className="fab fa-twitter me-2" /> Twitter
              </a>
              <a className="btn btn-link" href="#">
                <i className="fab fa-linkedin-in me-2" /> LinkedIn
              </a>
              <a className="btn btn-link" href="#">
                <i className="fab fa-instagram me-2" /> Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Footer End */}
    </>
  );
};

export default Hadith;
