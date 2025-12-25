import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">Selamat Datang di HydroGrow</h1>
        <p className="hero-subtitle">
          Temukan masa depan pertanian perkotaan yang berkelanjutan.
          Mulai perjalanan Anda menuju kehidupan yang lebih hijau dan mandiri pangan.
        </p>
        <div className="cta-buttons">
          <Link to="/step-by-step" className="cta-button cta-primary">Mulai Sekarang</Link>
          <Link to="/step-by-step" className="cta-button cta-secondary">Pelajari Lebih Lanjut</Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="features-title">Mengapa Memilih Hidroponik?</h2>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-item-icon">🌱</div>
            <h3 className="feature-item-title">Hemat Lahan</h3>
            <p className="feature-item-text">
              Tanam lebih banyak dengan ruang minimal. Cocok untuk apartemen dan rumah kota.
            </p>
          </div>
          <div className="feature-item">
            <div className="feature-item-icon">💧</div>
            <h3 className="feature-item-title">Hemat Air</h3>
            <p className="feature-item-text">
              Gunakan 90% lebih sedikit air dibanding pertanian tradisional.
            </p>
          </div>
          <div className="feature-item">
            <div className="feature-item-icon">⚡</div>
            <h3 className="feature-item-title">Pertumbuhan Cepat</h3>
            <p className="feature-item-text">
              Tanaman tumbuh 30-50% lebih cepat dengan nutrisi yang optimal.
            </p>
          </div>
          <div className="feature-item">
            <div className="feature-item-icon">🌿</div>
            <h3 className="feature-item-title">Bebas Pestisida</h3>
            <p className="feature-item-text">
              Hasilkan sayuran organik yang sehat tanpa bahan kimia berbahaya.
            </p>
          </div>
        </div>
      </section>

      {/* Image Section 1 */}
      <section
        className="image-section"
        style={{ backgroundImage: 'url(/hydroponic-plants.png)' }}
      >
        <div className="image-overlay-text">
          Teknologi Modern untuk Masa Depan Hijau
        </div>
      </section>

      {/* Content Section */}
      <div className="content-section">
        <section className="info-card">
          <div className="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>
          <h2 className="section-title">Apa itu Berkebun?</h2>
          <p className="section-text">
            Berkebun adalah kegiatan menanam, merawat, dan memelihara tanaman.
            Ini bukan sekadar hobi, tetapi sebuah seni menciptakan kehidupan dan keindahan.
            Melalui berkebun, kita belajar ketelatenan, kesabaran, dan menghargai proses alam
            dalam menghasilkan pangan segar atau lingkungan yang asri. Berkebun juga menjadi
            terapi alami yang menenangkan pikiran dan menyehatkan tubuh.
          </p>
        </section>

        <section className="info-card">
          <div className="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.84L18 12v8h-2v-6h-8v6H6v-8l6-6.16z" />
            </svg>
          </div>
          <h2 className="section-title">Apa itu Hidroponik?</h2>
          <p className="section-text">
            Hidroponik berasal dari kata Yunani "hydro" (air) dan "ponos" (daya/kerja).
            Ini adalah metode budidaya tanaman tanpa menggunakan tanah, melainkan menggunakan air
            yang kaya akan nutrisi mineral. Hidroponik memungkinkan tanaman tumbuh lebih cepat,
            hemat lahan, dan lebih efisien dalam penggunaan air dibandingkan pertanian konvensional.
            Cocok untuk area perkotaan dengan lahan terbatas.
          </p>
        </section>

        <section className="info-card">
          <div className="feature-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          <h2 className="section-title">Tujuan HydroGrow</h2>
          <p className="section-text">
            HydroGrow hadir dengan visi untuk memasyarakatkan pertanian modern yang ramah lingkungan
            dan berkelanjutan. Kami percaya bahwa setiap orang berhak memiliki akses terhadap pangan
            segar dan berkualitas.
          </p>
          <div className="goal-highlight">
            Memberdayakan setiap individu untuk mandiri pangan dan menciptakan lingkungan hijau
            melalui solusi hidroponik yang mudah, terjangkau, dan inovatif. Bersama HydroGrow,
            wujudkan impian berkebun modern Anda!
          </div>
        </section>
      </div>

      {/* Image Section 2 */}
      <section
        className="image-section"
        style={{ backgroundImage: 'url(/urban-farming.png)' }}
      >
        <div className="image-overlay-text">
          Pertanian Perkotaan yang Berkelanjutan
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="features-section">
        <h2 className="features-title">Siap Memulai Perjalanan Hijau Anda?</h2>
        <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '2rem', maxWidth: '700px', margin: '0 auto 2rem' }}>
          Bergabunglah dengan ribuan orang yang telah mengubah hidup mereka dengan hidroponik.
          Mulai tanam sayuran segar di rumah Anda hari ini!
        </p>
        <div className="cta-buttons">
          <a href="https://wa.me/6287889052756?text=Halo%20Admin%20HydroGrow%20👋%0ASaya%20ingin%20bertanya%20seputar%20berkebun%20hidroponik.%0AMohon%20bantuannya%20ya%20🙏" target="_blank" rel="noopener noreferrer" className="cta-button cta-primary">Hubungi Kami</a>
          <Link to="/step-by-step" className="cta-button cta-secondary">Lihat Panduan</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
