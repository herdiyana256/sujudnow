import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { FiRefreshCcw } from 'react-icons/fi'; // Mengimpor ikon refresh dari react-icons
import './ZakatCal.css';

const ZakatCal = () => {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('Rp');
  const [zakatType, setZakatType] = useState('Zakat Fitrah');
  const [result, setResult] = useState('');
  const [total, setTotal] = useState(0);
  const [debt, setDebt] = useState('');
  const [additionalIncome, setAdditionalIncome] = useState('');
  const [goldPrice, setGoldPrice] = useState(1140000); // Harga emas default per gram
  const [nisab, setNisab] = useState(7968750); // Nisab default
  const [daysFidyah, setDaysFidyah] = useState(''); // Untuk Zakat Fidyah
  const [printResult, setPrintResult] = useState(false);
  const [statistics, setStatistics] = useState([]);
  const [detailExplanation, setDetailExplanation] = useState('');

  const currencyRates = {
    Rp: 1,
    $: 15000, // Contoh kurs Rp ke $; sesuaikan dengan kurs saat ini
  };

  const formatNumber = (number) => {
    return number.toLocaleString('id-ID');
  };

  const zakatDescriptions = {
    'Zakat Fitrah': 'Zakat Fitrah adalah zakat yang wajib dikeluarkan menjelang akhir Ramadan untuk setiap jiwa. Ini bertujuan untuk membersihkan diri dari dosa-dosa kecil selama Ramadan dan membantu mereka yang membutuhkan di hari raya Idul Fitri. Jumlah zakat fitrah biasanya berupa makanan pokok atau uang senilai makanan pokok tersebut.',
    'Zakat Mal': 'Zakat Mal dikenakan pada harta kekayaan seperti uang, emas, perak, dan barang dagangan jika telah mencapai nishab (85 gram emas) dan sudah dimiliki selama satu tahun. Zakat ini berfungsi untuk membersihkan harta dan mendistribusikan kekayaan kepada yang membutuhkan.',
    'Zakat Penghasilan': 'Zakat Penghasilan adalah zakat yang dikenakan atas pendapatan atau gaji rutin bulanan jika total pendapatan bersih mencapai nishab. Ini berfungsi untuk memastikan bahwa pendapatan yang diperoleh juga dibagikan kepada mereka yang membutuhkan.',
    'Zakat Pertanian': 'Zakat Pertanian dikenakan pada hasil panen pertanian yang dihasilkan selama setahun. Jika panen tersebut diairi dengan biaya, zakatnya adalah 5%, dan jika diairi secara alami, zakatnya adalah 10%. Zakat ini memastikan bahwa hasil bumi juga dinikmati oleh mereka yang kurang mampu.',
    'Zakat Emas dan Perak': 'Zakat Emas dan Perak dikenakan pada emas dan perak yang dimiliki jika jumlahnya mencapai nishab (85 gram emas atau 595 gram perak) dan telah dimiliki selama satu tahun. Zakat ini bertujuan untuk membersihkan harta dan membagikan sebagian dari kekayaan yang dimiliki.',
    'Zakat Fidyah': 'Zakat Fidyah adalah zakat yang dikeluarkan untuk mengganti puasa yang tidak dapat dilakukan karena alasan kesehatan atau usia lanjut. Fidyah biasanya dibayar dalam bentuk makanan pokok atau uang sesuai dengan nilai yang berlaku, seperti Rp60.000 per hari puasa yang ditinggalkan.',
    'Zakat Perdagangan': 'Zakat Perdagangan dikenakan pada harta dagangan atau keuntungan usaha jika telah mencapai nishab dan sudah dimiliki selama satu tahun. Zakat ini berlaku untuk keuntungan dari usaha dagang dan bertujuan untuk membagikan sebagian dari keuntungan kepada yang membutuhkan.'
  };

  const handleCalculate = () => {
    if (zakatType === 'Zakat Fidyah' && (!daysFidyah || isNaN(daysFidyah))) {
      Swal.fire('Error', 'Anda harus mengisi jumlah hari puasa yang batal!', 'error');
      return;
    }

    if (zakatType !== 'Zakat Fidyah' && (!amount || isNaN(amount))) {
      Swal.fire('Error', 'Anda harus mengisi jumlah harta/penghasilan!', 'error');
      return;
    }

    if (!zakatType) {
      Swal.fire('Error', 'Anda harus memilih jenis zakat!', 'error');
      return;
    }

    const numericAmount = parseFloat(amount);
    const numericDebt = parseFloat(debt) || 0;
    const numericAdditionalIncome = parseFloat(additionalIncome) || 0;
    const numericDaysFidyah = parseFloat(daysFidyah) || 0;
    const rate = currencyRates[currency];
    const convertedAmount = numericAmount / rate;
    let zakatAmount = 0;
    let detail = '';
    let nishabValue = nisab;
    const netWealth = numericAmount + numericAdditionalIncome - numericDebt;

    switch (zakatType) {
      case 'Zakat Fitrah':
        zakatAmount = 60000; // Berdasarkan SK BAZNAS No. 07 Tahun 2023
        detail = 'Jumlah zakat fitrah yang harus dikeluarkan adalah Rp60.000 untuk setiap jiwa.';
        setDetailExplanation('Jumlah zakat yang harus dikeluarkan: 60.000 Rp atas perhitungan 1 jiwa x Rp60.000');
        break;
      case 'Zakat Mal':
        nishabValue = 85 * goldPrice; // Nishab dalam Rp
        if (netWealth >= nishabValue) {
          zakatAmount = netWealth * 0.025;
          detail = `Zakat Mal: ${formatNumber(zakatAmount)} ${currency}`;
          setDetailExplanation(`Jumlah zakat yang harus dikeluarkan: ${formatNumber(zakatAmount)} ${currency} atas perhitungan (${formatNumber(netWealth)} - ${formatNumber(numericDebt)} + ${formatNumber(numericAdditionalIncome)}) x 2.5%`);
        } else {
          Swal.fire('Info', 'Anda Belum Wajib Membayar Zakat Maal!', 'info');
          return;
        }
        break;
      case 'Zakat Penghasilan':
        nishabValue = 85 * goldPrice;
        if (netWealth >= nishabValue) {
          zakatAmount = netWealth * 0.025;
          detail = `Zakat Penghasilan: ${formatNumber(zakatAmount)} ${currency}`;
          setDetailExplanation(`Jumlah zakat yang harus dikeluarkan: ${formatNumber(zakatAmount)} ${currency} atas perhitungan (${formatNumber(netWealth)} - ${formatNumber(numericDebt)} + ${formatNumber(numericAdditionalIncome)}) x 2.5%`);
        } else {
          Swal.fire('Info', 'Anda Belum Wajib Membayar Zakat Penghasilan!', 'info');
          return;
        }
        break;
      case 'Zakat Pertanian':
        nishabValue = 653; // Nishab dalam kg
        zakatAmount = numericAmount * 0.10; // Asumsi pengairan alami 10%
        detail = `Zakat Pertanian: ${formatNumber(zakatAmount)} ${currency}`;
        setDetailExplanation(`Jumlah zakat yang harus dikeluarkan: ${formatNumber(zakatAmount)} ${currency} atas perhitungan ${formatNumber(numericAmount)} x 10%`);
        break;
      case 'Zakat Emas dan Perak':
        nishabValue = 85 * goldPrice;
        if (numericAmount >= nishabValue) {
          zakatAmount = numericAmount * 0.025;
          detail = `Zakat Emas dan Perak: ${formatNumber(zakatAmount)} ${currency}`;
          setDetailExplanation(`Jumlah zakat yang harus dikeluarkan: ${formatNumber(zakatAmount)} ${currency} atas perhitungan ${formatNumber(numericAmount)} x 2.5%`);
        } else {
          Swal.fire('Info', 'Anda Belum Wajib Membayar Zakat Emas dan Perak!', 'info');
          return;
        }
        break;
      case 'Zakat Fidyah':
        const fidyahPerDay = 60000; // Rp60.000 per hari/jiwa
        zakatAmount = numericDaysFidyah * fidyahPerDay;
        detail = `Fidyah untuk ${numericDaysFidyah} hari puasa batal: ${formatNumber(zakatAmount)} ${currency}`;
        setDetailExplanation(`Jumlah zakat yang harus dikeluarkan: ${formatNumber(zakatAmount)} ${currency} atas perhitungan ${numericDaysFidyah} hari x Rp60.000`);
        break;
      case 'Zakat Perdagangan':
        nishabValue = 85 * goldPrice;
        if (netWealth >= nishabValue) {
          zakatAmount = netWealth * 0.025;
          detail = `Zakat Perdagangan: ${formatNumber(zakatAmount)} ${currency}`;
          setDetailExplanation(`Jumlah zakat yang harus dikeluarkan: ${formatNumber(zakatAmount)} ${currency} atas perhitungan (${formatNumber(netWealth)} - ${formatNumber(numericDebt)} + ${formatNumber(numericAdditionalIncome)}) x 2.5%`);
        } else {
          Swal.fire('Info', 'Anda Belum Wajib Membayar Zakat Perdagangan!', 'info');
          return;
        }
        break;
      default:
        break;
    }

    setTotal(zakatAmount);
    setResult(zakatAmount > 0
      ? `Jumlah zakat yang harus dikeluarkan: ${formatNumber(zakatAmount)} ${currency}`
      : `Anda belum wajib berzakat karena ${detail}`);
    setStatistics([
      { label: 'Jenis Zakat', value: zakatType },
      { label: 'Jumlah Harta', value: `${formatNumber(numericAmount)} ${currency}` },
      { label: 'Pendapatan Lain', value: `${formatNumber(numericAdditionalIncome)} ${currency}` },
      { label: 'Hutang/Cicilan', value: `${formatNumber(numericDebt)} ${currency}` },
      { label: 'Harga Emas/gram', value: `${formatNumber(goldPrice)} ${currency}` },
      { label: 'Nishab', value: formatNumber(nishabValue) },
      { label: 'Total Zakat', value: formatNumber(zakatAmount) },
    ]);
    setPrintResult(true);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>Hasil Perhitungan Zakat</title>');
    printWindow.document.write('<style>body{font-family: Arial, sans-serif;} .result{padding: 20px;} table{width: 100%; border-collapse: collapse;} td{border: 1px solid #ddd; padding: 8px;}</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write('<h1>Hasil Perhitungan Zakat</h1>');
    printWindow.document.write(`<p>${result}</p>`);
    printWindow.document.write('<h2>Detail Perhitungan Zakat</h2>');
    printWindow.document.write('<table><tbody>');
    statistics.forEach(stat => {
      printWindow.document.write(`<tr><td>${stat.label}</td><td>${stat.value}</td></tr>`);
    });
    printWindow.document.write('</tbody></table>');
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
  };

  const handleRefresh = () => {
    setAmount('');
    setCurrency('Rp');
    setZakatType('Zakat Fitrah');
    setResult('');
    setTotal(0);
    setDebt('');
    setAdditionalIncome('');
    setGoldPrice(1140000);
    setNisab(7968750);
    setDaysFidyah('');
    setPrintResult(false);
    setStatistics([]);
    setDetailExplanation('');
  };

  return (

    <div className="main-container">
      <h1>Kalkulator Zakat - حاسبة الزكاة </h1>
      <div className="calculator-info-container">
        <p>{zakatDescriptions[zakatType]}</p>
      </div>
      <div className="calculator">
        <label>
          Jenis Zakat:
          <select value={zakatType} onChange={(e) => setZakatType(e.target.value)}>
            {Object.keys(zakatDescriptions).map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>
        {zakatType !== 'Zakat Fidyah' && (
          <>
            <label>
              Jumlah Harta/Penghasilan:
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </label>
            <label>
              Harga Emas/gram saat ini:
              <input
                type="number"
                value={goldPrice}
                onChange={(e) => setGoldPrice(e.target.value)}
              />
            </label>
            {zakatType !== 'Zakat Fitrah' && (
              <>
                <label>
                  Hutang/Cicilan Bulanan:
                  <input
                    type="number"
                    value={debt}
                    onChange={(e) => setDebt(e.target.value)}
                  />
                </label>
                <label>
                  Pendapatan Lain Bulanan:
                  <input
                    type="number"
                    value={additionalIncome}
                    onChange={(e) => setAdditionalIncome(e.target.value)}
                  />
                </label>
              </>
            )}
          </>
        )}
        {zakatType === 'Zakat Fidyah' && (
          <label>
            Jumlah Hari Puasa Batal:
            <input
              type="number"
              value={daysFidyah}
              onChange={(e) => setDaysFidyah(e.target.value)}
            />
          </label>
        )}
        <button className='btn-info' onClick={handleCalculate}>Hitung Zakat</button>
        <button className="btn-primary" onClick={handlePrint}>Cetak Hasil</button>
        <button className="refresh-button" onClick={handleRefresh}>
          <FiRefreshCcw />
        </button>
        {result && (
          <div className="result">
            <h3>Hasil Perhitungan Zakat</h3>
            <p>{result}</p>
            {printResult && (
              <div className="printable">
                <h3>Detail Perhitungan Zakat</h3>
                <div className="statistics">
                  <table>
                    <tbody>
                      {statistics.map((item, index) => (
                        <tr key={index}>
                          <td>{item.label}</td>
                          <td>{item.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {detailExplanation && <p>{detailExplanation}</p>}
              </div>
            )}
          </div>
        )}
      </div>
      
    </div>

    
  );
};

export default ZakatCal;
