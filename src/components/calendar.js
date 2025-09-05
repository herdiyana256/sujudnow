import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import { Link } from 'react-router-dom'; // Impor Link dari react-router-dom
import './qiblat.css';



const months = [
  { value: 1, label: 'Januari' }, { value: 2, label: 'Februari' }, { value: 3, label: 'Maret' },
  { value: 4, label: 'April' }, { value: 5, label: 'Mei' }, { value: 6, label: 'Juni' },
  { value: 7, label: 'Juli' }, { value: 8, label: 'Agustus' }, { value: 9, label: 'September' },
  { value: 10, label: 'Oktober' }, { value: 11, label: 'November' }, { value: 12, label: 'Desember' }
];

const weekdays = {
  'Sunday': 'Minggu',
  'Monday': 'Senin',
  'Tuesday': 'Selasa',
  'Wednesday': 'Rabu',
  'Thursday': 'Kamis',
  'Friday': 'Jumat',
  'Saturday': 'Sabtu'
};

const hijriMonths = [
  { number: 1, name: 'Muharram', arabic: 'مُحَرَّم' }, 
  { number: 2, name: 'Ṣafar', arabic: 'صَفَر' }, 
  { number: 3, name: 'Rabi’ al-awwal', arabic: 'رَبِيع ٱلْأَوَّل' }, 
  { number: 4, name: 'Rabi’ al-thani', arabic: 'رَبِيع ٱلثَّانِي' }, 
  { number: 5, name: 'Jumada al-awwal', arabic: 'جُمَادَى ٱلْأُولَىٰ' }, 
  { number: 6, name: 'Jumada al-thani', arabic: 'جُمَادَى ٱلثَّانِيَة' }, 
  { number: 7, name: 'Rajab', arabic: 'رَجَب' }, 
  { number: 8, name: 'Sha’ban', arabic: 'شَعْبَان' }, 
  { number: 9, name: 'Ramadan', arabic: 'رَمَضَان' }, 
  { number: 10, name: 'Shawwal', arabic: 'شَوَّال' }, 
  { number: 11, name: 'Dhu al-Qa’dah', arabic: 'ذُو ٱلْقَعْدَة' }, 
  { number: 12, name: 'Dhu al-Hijjah', arabic: 'ذُو ٱلْحِجَّة' }
];

const Calendar = () => {
  const [hijriCalendar, setHijriCalendar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [month, setMonth] = useState(9); // Default September
  const [year, setYear] = useState(2024); // Default 2024

  const fetchHijriCalendar = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`https://api.aladhan.com/v1/gToHCalendar/${month}/${year}`);
      setHijriCalendar(response.data.data);
      setLoading(false);
    } catch (error) {
      setError('Error fetching data.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHijriCalendar();
  }, [month, year]);

  const handleMonthChange = (event) => {
    setMonth(parseInt(event.target.value, 10));
  };

  const handleYearChange = (event) => {
    setYear(parseInt(event.target.value, 10));
  };

  const getHijriMonthName = (monthNumber) => {
    const month = hijriMonths.find(m => m.number === monthNumber);
    return month ? `${month.name} - ${month.arabic}` : '';
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text(`Kalender Hijriah ${months.find(m => m.value === month).label} ${year}`, 10, 10);
    
    hijriCalendar.forEach((day, index) => {
      const y = 20 + (index * 10);
      doc.text(`${day.gregorian.date} | ${day.hijri.day} ${getHijriMonthName(parseInt(day.hijri.month.number, 10))} | ${weekdays[day.gregorian.weekday.en]}`, 10, y);
    });

    doc.save('kalender-hijriah.pdf');
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      hijriCalendar.map(day => ({
        'Tanggal Gregorian': day.gregorian.date,
        'Tanggal Hijriah': `${day.hijri.day} ${getHijriMonthName(parseInt(day.hijri.month.number, 10))}`,
        'Hari': weekdays[day.gregorian.weekday.en]
      }))
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Kalender Hijriah');
    XLSX.writeFile(workbook, 'kalender-hijriah.xlsx');
  };

  const exportToCSV = () => {
    const csvRows = [
      ['Tanggal Gregorian', 'Tanggal Hijriah', 'Hari'],
      ...hijriCalendar.map(day => [
        day.gregorian.date,
        `${day.hijri.day} ${getHijriMonthName(parseInt(day.hijri.month.number, 10))}`,
        weekdays[day.gregorian.weekday.en]
      ])
    ];

    const csvContent = csvRows.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'kalender-hijriah.csv');
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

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
                Sujud<span className="text-primary">Now</span>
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
                <h1 className="display-1 text-dark">Kalender Hijriah</h1>
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item">
                    <Link to="/">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item text-dark" aria-current="page">
                    Kalender Hijriah
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Hero End */}

      <div className="container py-5">
        <div className="d-flex justify-content-between mb-3">
          <div>
            <button onClick={exportToPDF} className="btn btn-danger me-2">Export PDF</button>
            <button onClick={exportToExcel} className="btn btn-success me-2">Export Excel</button>
            <button onClick={exportToCSV} className="btn btn-info">Export CSV</button>
          </div>
          <div>
            <select value={month} onChange={handleMonthChange} className="form-select me-2">
              {months.map(m => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
            <input 
              type="number" 
              value={year} 
              onChange={handleYearChange} 
              className="form-control" 
              placeholder="Tahun" 
            />
          </div>
        </div>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Tanggal Gregorian</th>
              <th>Tanggal Hijriah</th>
              <th>Hari</th>
            </tr>
          </thead>
          <tbody>
            {hijriCalendar.map((day, index) => (
              <tr key={index}>
                <td>{day.gregorian.date}</td>
                <td>{`${day.hijri.day} ${getHijriMonthName(parseInt(day.hijri.month.number, 10))}`}</td>
                <td>{weekdays[day.gregorian.weekday.en]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
}

export default Calendar;
