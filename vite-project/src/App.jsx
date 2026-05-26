import React from 'react';
import './App.css';

function App() {
  const namaSekolah = "SMA Nusantara Bakti";

  // Array of Objects - Data Profil Siswa
  const dataSiswa = [
    {
      id: 1,
      nama: "Ahmad Rifai",
      asal: "Bandung",
      hobi: "Fotografi & Basket",
      nilai: 92,
      isAktif: true,
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      nama: "Citra Lestari",
      asal: "Yogyakarta",
      hobi: "Menulis & Membaca",
      nilai: 95,
      isAktif: true,
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 3,
      nama: "Bagas Saputra",
      asal: "Surabaya",
      hobi: "Gaming & Coding",
      nilai: 88,
      isAktif: false,
      image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 4,
      nama: "Anisa Rahman",
      asal: "Jakarta",
      hobi: "Menari & Memasak",
      nilai: 90,
      isAktif: true,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <div className="app-container">
      <header className="header">
        <h1>Buku Tahunan Digital</h1>
        <h2>{namaSekolah}</h2>
        <div className="underline"></div>
      </header>

      <div className="card-grid">
        {dataSiswa.map((siswa) => (
          <div key={siswa.id} className="profile-card">
            <span className={`status-badge ${siswa.isAktif ? 'aktif' : 'alumni'}`}>
              {siswa.isAktif ? 'Aktif' : 'Alumni'}
            </span>

            <div className="avatar">
              <img src={siswa.image} alt={siswa.nama} className="profile-image" />
            </div>

            <h3 className="student-name">{siswa.nama}</h3>
            <p className="student-origin">📍 {siswa.asal}</p>

            <hr className="divider" />

            <div className="student-details">
              <p><strong>Hobi:</strong> {siswa.hobi}</p>
              <p><strong>Rata-rata Nilai:</strong> <span className="score-tag">{siswa.nilai}</span></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
