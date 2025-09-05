import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Impor semua komponen halaman
import Home from './components/home'; // Pastikan path sesuai
import About from './components/about';
import Activity from './components/activity';
import Calendar from './components/calendar';
import Contact from './components/contact';
// import Event from './components/events';
import PrayerTime from './components/prayer_time';
import Qiblat from './components/Qiblat';
import Reflections from './components/reflections';
import ZakatCal from './components/zakat_cal';
import Zikir from './components/zikir';
import Hadith from './components/hadith';
import Alquran from './components/alquran';
import SurahDetail from './components/SurahDetail';
import Donasi from './components/donasi'; 
import Husna from './components/husna';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/activity" element={<Activity />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/contact" element={<Contact />} />
        {/* <Route path="/event" element={<Event />} /> */}
        <Route path="/prayer_time" element={<PrayerTime />} />
        <Route path="/qiblat" element={<Qiblat />} />
        <Route path="/reflections" element={<Reflections />} />
        <Route path="/zakat_cal" element={<ZakatCal />} />
        <Route path="/zikir" element={<Zikir />} />
        <Route path="/hadith" element={<Hadith />} />
        <Route path="/alquran" element={<Alquran />} />
        <Route path="/surah/:id" element={<SurahDetail />} />
        {/* Tambahkan route untuk SurahDetail */}
        <Route path="/alquran/:number" element={<SurahDetail />} />
        <Route path="/donasi" element={<Donasi />} /> 
        <Route path="/husna" element={<Husna />} />
        
      </Routes>
    </Router>
  );
}

export default App;
