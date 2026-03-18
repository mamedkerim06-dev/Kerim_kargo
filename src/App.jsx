import React, { useState } from 'react';
import './App.css';

function App() {
  // Örnek Kargo Verileri
  const [parcels] = useState([
    { id: 'PYG-1025', status: 'Yolda', from: 'Aşkabat', to: 'Merv', update: 'Bugün 09:30' },
    { id: 'PYG-4450', status: 'Teslim Edildi', from: 'İstanbul', to: 'Aşkabat', update: 'Dün 14:15' },
    { id: 'PYG-8812', status: 'Hazırlanıyor', from: 'Balkanabat', to: 'Aşkabat', update: 'Bugün 08:00' },
  ]);

  return (
    <div className="app-container">
      {/* Yan Menü (Sidebar) */}
      <nav className="sidebar">
        <div className="logo">PYGAM LOGISTICS</div>
        <ul className="nav-links">
          <li className="active">📦 Dashboard</li>
          <li>🚛 Filomuz</li>
          <li>📊 Raporlar</li>
          <li>⚙️ Ayarlar</li>
        </ul>
      </nav>

      {/* Ana İçerik Alanı */}
      <main className="main-content">
        <header className="top-bar">
          <h1>Kargo Takip Paneli</h1>
          <div className="search-box">
            <input type="text" placeholder="Takip No ile Ara..." />
            <button>Sorgula</button>
          </div>
        </header>

        {/* İstatistik Kartları */}
        <section className="stats-grid">
          <div className="card"><h3>3</h3><p>Aktif Kargo</p></div>
          <div className="card"><h3>128</h3><p>Toplam Teslimat</p></div>
          <div className="card"><h3>%99</h3><p>Müşteri Memnuniyeti</p></div>
        </section>

        {/* Kargo Tablosu */}
        <section className="table-container">
          <h3>Son Gönderiler</h3>
          <table>
            <thead>
              <tr>
                <th>Takip No</th>
                <th>Durum</th>
                <th>Rota</th>
                <th>Son Güncelleme</th>
              </tr>
            </thead>
            <tbody>
              {parcels.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.id}</strong></td>
                  <td>
                    <span className={`status-badge ${item.status.toLowerCase().replace(' ', '-')}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>{item.from} → {item.to}</td>
                  <td>{item.update}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;