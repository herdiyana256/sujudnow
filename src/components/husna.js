import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // Pastikan Link diimpor
import './Husna.css'; // Import CSS file

const Husna = () => {
  const [asmaulHusna, setAsmaulHusna] = useState([]);
  const [lovedStatus, setLovedStatus] = useState({}); // Tambahkan state untuk loved status
  const [loveCounts, setLoveCounts] = useState({}); // Tambahkan state untuk menghitung jumlah "Love"

  useEffect(() => {
    // Fetch all Asmaul Husna names
    fetch('https://api.aladhan.com/v1/asmaAlHusna/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99')
      .then(response => response.json())
      .then(data => {
        // Translate meanings to Indonesian
        const translatedData = data.data.map(item => ({
          ...item,
          en: { meaning: translateToIndonesian(item.en.meaning) }
        }));
        setAsmaulHusna(translatedData);
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const translateToIndonesian = (englishMeaning) => {
    // Example translations
    const translations = {
        "The Beneficent": "Yang Maha Pengasih",
        "The Merciful": "Yang Maha Penyayang",
        "The King / Eternal Lord": "Raja / Tuhan Yang Kekal",
        "The Purest": "Yang Maha Suci",
        "The Source of Peace": "Sumber Kedamaian",
        "The Inspirer of Faith": "Pemberi Keimanan",
        "The Guardian": "Pelindung",
        "The Precious / The Most Mighty": "Yang Maha Berharga / Yang Maha Kuat",
        "The Compeller": "Yang Maha Memaksa",
        "The Greatest": "Yang Maha Besar",
        "The Creator": "Yang Maha Pencipta",
        "The Maker of Order": "Yang Maha Membuat Aturan",
        "The Shaper of Beauty": "Yang Maha Membentuk Keindahan",
        "The Forgiving": "Yang Maha Pengampun",
        "The Subduer": "Yang Maha Menundukkan",
        "The Giver of All": "Yang Maha Memberi Segalanya",
        "The Sustainer": "Yang Maha Memelihara",
        "The Opener": "Yang Maha Membuka",
        "The Knower of All": "Yang Maha Mengetahui Segalanya",
        "The Constrictor": "Yang Maha Menyempitkan",
        "The Reliever": "Yang Maha Melapangkan",
        "The Abaser": "Yang Maha Merendahkan",
        "The Exalter": "Yang Maha Meninggikan",
        "The Bestower of Honour": "Yang Maha Memberi Kehormatan",
        "The Humiliator": "Yang Maha Merendahkan",
        "The Hearer of All": "Yang Maha Mendengar Segalanya",
        "The Seer of All": "Yang Maha Melihat Segalanya",
        "The Judge": "Yang Maha Hakim",
        "The Just": "Yang Maha Adil",
        "The Subtle One": "Yang Maha Halus",
        "The All Aware": "Yang Maha Mengetahui",
        "The Forbearing": "Yang Maha Penyabar",
        "The Magnificent": "Yang Maha Agung",
        "The Great Forgiver": "Yang Maha Pengampun",
        "The Rewarder of Thankfulness": "Yang Maha Memberi Balasan Terhadap Syukur",
        "The Highest": "Yang Maha Tinggi",
        "The Greatest": "Yang Maha Besar",
        "The Preserver": "Yang Maha Memelihara",
        "The Nourisher": "Yang Maha Memberi Nutrisi",
        "The Reckoner": "Yang Maha Menghitung",
        "The Majestic": "Yang Maha Megah",
        "The Generous": "Yang Maha Dermawan",
        "The Watchful One": "Yang Maha Mengawasi",
        "The Responder to Prayer": "Yang Maha Menjawab Doa",
        "The All Comprehending": "Yang Maha Luas",
        "The Perfectly Wise": "Yang Maha Bijaksana",
        "The Loving One": "Yang Maha Penyayang",
        "The Most Glorious One": "Yang Maha Mulia",
        "The Resurrector": "Yang Maha Menghidupkan Kembali",
        "The Witness": "Yang Maha Menyaksikan",
        "The Truth": "Yang Maha Benar",
        "The Trustee": "Yang Maha Mempercayakan",
        "The Possessor of All Strength": "Yang Maha Memiliki Segala Kekuatan",
        "The Forceful": "Yang Maha Kuat",
        "The Protector": "Yang Maha Melindungi",
        "The Praised": "Yang Maha Terpuji",
        "The Appraiser": "Yang Maha Menilai",
        "The Originator": "Yang Maha Memulai",
        "The Restorer": "Yang Maha Mengembalikan",
        "The Giver of Life": "Yang Maha Memberi Kehidupan",
        "The Taker of Life": "Yang Maha Mengambil Kehidupan",
        "The Ever-Living": "Yang Maha Hidup Selamanya",
        "The Self-Existing": "Yang Maha Ada Dengan Sendirinya",
        "The Finder": "Yang Maha Menemukan",
        "The Glorious": "Yang Maha Agung",
        "The Only One": "Yang Maha Esa",
        "The One": "Yang Maha Tunggal",
        "The Supreme Provider": "Yang Maha Pemberi",
        "The Powerful": "Yang Maha Berkuasa",
        "The Creator of All Power": "Yang Maha Menciptakan Segala Kekuatan",
        "The Expediter": "Yang Maha Mempercepat",
        "The Delayer": "Yang Maha Menunda",
        "The First": "Yang Maha Pertama",
        "The Last": "Yang Maha Terakhir",
        "The Manifest": "Yang Maha Nyata",
        "The Hidden": "Yang Maha Gaib",
        "The Governor": "Yang Maha Mengatur",
        "The Supreme One": "Yang Maha Tinggi",
        "The Doer of Good": "Yang Maha Berbuat Baik",
        "The Guide to Repentance": "Yang Maha Membimbing Taubat",
        "The Avenger": "Yang Maha Membalas",
        "The Forgiver": "Yang Maha Mengampuni",
        "The Clement": "Yang Maha Lemah Lembut",
        "The Owner / Sovereign of All": "Pemilik / Penguasa Segala Sesuatu",
        "Possessor of Majesty and Bounty": "Pemilik Keagungan dan Kebaikan",
        "The Equitable One": "Yang Maha Adil",
        "The Gatherer": "Yang Maha Mengumpulkan",
        "The Rich One": "Yang Maha Kaya",
        "The Enricher": "Yang Maha Mencukupi",
        "The Preventer of Harm": "Yang Maha Mencegah Kemudharatan",
        "The Creator of the Harmful": "Yang Maha Menciptakan Kemudharatan",
        "The Bestower of Benefits": "Yang Maha Memberi Manfaat",
        "The Light": "Yang Maha Terang",
        "The Guider": "Yang Maha Membimbing",
        "The Originator": "Yang Maha Membuat",
        "The Everlasting One": "Yang Maha Kekal",
        "The Inheritor": "Yang Maha Memiliki Warisan",
        "The Most Righteous Guide": "Panduan Yang Paling Benar",
        "The Patient One": "Yang Maha Sabar"
      };
    return translations[englishMeaning] || englishMeaning;
  };

  const handleLoveClick = (number) => {
    console.log(`Love clicked for ${number}`); // Debugging line
  
    setLovedStatus((prevStatus) => {
      const newStatus = !prevStatus[number];
      console.log(`New status for ${number}: ${newStatus}`); // Debugging line
  
      setLoveCounts((prevCounts) => {
        const currentCount = prevCounts[number] || 0;
        const newCount = newStatus ? currentCount + 1 : Math.max(currentCount - 1, 0);
  
        console.log(`Updating count for ${number}: ${newCount}`); // Debugging line
        return {
          ...prevCounts,
          [number]: Math.min(newCount, 10000000), // batas maksimal 10 juta
        };
      });
  
      return {
        ...prevStatus,
        [number]: newStatus,
      };
    });
  };
  
  

  const handleShareClick = (number) => {
    const url = `${window.location.origin}/asmaul-husna/${number}`;
  
    if (navigator.share) {
      // Menggunakan Web Share API jika tersedia
      navigator.share({
        title: `Asmaul Husna ${number}`,
        text: 'Lihat Asmaul Husna ini!',
        url: url,
      })
      .then(() => console.log('Tautan berhasil dibagikan'))
      .catch((err) => console.error('Gagal membagikan tautan:', err));
    } else {
      // Fallback ke clipboard jika Web Share API tidak tersedia
      navigator.clipboard
        .writeText(url)
        .then(() => alert('Tautan telah disalin ke clipboard!'))
        .catch((err) => console.error('Gagal menyalin tautan:', err));
    }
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
                <Link to="/event" className="nav-item nav-link"> {/* Ganti a dengan Link */}
                  Acara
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
            <h1 className="display-1 text-dark">Asma Al Husna</h1>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a href="#">Dashboard</a>
              </li>
              {/* <li className="breadcrumb-item">
                <a href="#">Pages</a>
              </li> */}
              <li className="breadcrumb-item text-dark" aria-current="page">
                Asma Al Husna
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Hero End */}


      {/* Topbar and Hero sections here */}

      <div className="container my-5">
        <h2 className="text-center mb-4">Asma Al Husna</h2>
        <p>
          <b>Asma Al Husna</b> adalah 99 nama-nama indah dan agung yang merujuk kepada Allah SWT, masing-masing menggambarkan sifat dan atribut-Nya. Dalam tradisi Islam, nama-nama ini dianggap sebagai cara untuk lebih memahami keagungan dan kebesaran Allah. Setiap nama memiliki makna yang mendalam dan sering kali dipahami sebagai refleksi dari kekuatan dan kualitas ilahi yang berbeda.
        </p>
        <div className="row">
          {asmaulHusna.map((item) => (
            <div key={item.number} className="col-lg-3 col-md-4 col-sm-6 mb-4">
              <div className="card husna-card">
                <div className="card-body">
                  <h5 className="card-title">
                    {item.number}. {item.transliteration}
                  </h5>
                  <p className="card-text">{item.en.meaning}</p>
                  <p className="card-text husna-arabic">{item.name}</p>
                  <div className="husna-icons">
                  <span
  className={`icon-heart ${lovedStatus[item.number] ? 'loved' : ''}`}
  onClick={() => handleLoveClick(item.number)}
>
  ❤️
</span>
                    <span
                      className="icon-share"
                      onClick={() => handleShareClick(item.number)}
                    >
                      🔗
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


      

      {/* Footer section here */}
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
        © <a href="#">SujudNow</a>, 2024 - Semua Hak Dilindungi.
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

export default Husna;
