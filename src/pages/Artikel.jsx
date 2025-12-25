import React from 'react';
import './Artikel.css';

const Artikel = () => {
    return (
        <div className="artikel-page">
            <header className="artikel-header">
                <h1>Artikel Hidroponik</h1>
                <p>Temukan berita terbaru, tren berkebun, dan tips praktis untuk sukses bertanam hidroponik.</p>
            </header>

            {/* Berita Hidroponik */}
            <section className="artikel-section">
                <h2>📰 Berita Hidroponik</h2>
                <div className="news-grid">
                    <article className="news-card featured">
                        <img src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=600&auto=format&fit=crop" alt="Hidroponik Urban" />
                        <div className="news-content">
                            <span className="news-tag">Terbaru</span>
                            <h3>Hidroponik Urban: Solusi Ketahanan Pangan di Kota Besar</h3>
                            <p>Sistem hidroponik vertikal menjadi jawaban untuk kebutuhan sayuran segar di tengah keterbatasan lahan perkotaan.</p>
                            <span className="news-date">24 Desember 2024</span>
                        </div>
                    </article>
                    <article className="news-card">
                        <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=400&auto=format&fit=crop" alt="Teknologi Hidroponik" />
                        <div className="news-content">
                            <h3>Teknologi IoT dalam Hidroponik Modern</h3>
                            <p>Sensor pintar membantu petani memantau nutrisi tanaman secara real-time.</p>
                            <span className="news-date">20 Desember 2024</span>
                        </div>
                    </article>
                    <article className="news-card">
                        <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=400&auto=format&fit=crop" alt="Panen Hidroponik" />
                        <div className="news-content">
                            <h3>Pemerintah Dorong Program Hidroponik Rumahan</h3>
                            <p>Inisiatif baru untuk meningkatkan kemandirian pangan keluarga Indonesia.</p>
                            <span className="news-date">18 Desember 2024</span>
                        </div>
                    </article>
                </div>
            </section>

            {/* Tren Berkebun */}
            <section className="artikel-section trend-section">
                <div className="section-header">
                    <h2>🌿 Tren Berkebun 2024</h2>
                    <p className="section-subtitle">Temukan tren terbaru yang sedang populer di dunia pertanian urban</p>
                </div>
                <div className="trend-grid">
                    <div className="trend-card trend-featured">
                        <div className="trend-badge">🔥 Hot</div>
                        <div className="trend-icon-wrapper">
                            <span className="trend-icon">🌱</span>
                        </div>
                        <div className="trend-number">01</div>
                        <div className="trend-info">
                            <h3>Microgreens</h3>
                            <p>Sayuran mini kaya nutrisi yang bisa dipanen dalam 7-14 hari. Populer di kalangan pecinta makanan sehat.</p>
                            <div className="trend-tags">
                                <span className="tag">Mudah</span>
                                <span className="tag">Cepat Panen</span>
                            </div>
                        </div>
                    </div>
                    <div className="trend-card">
                        <div className="trend-badge trending">📈 Trending</div>
                        <div className="trend-icon-wrapper">
                            <span className="trend-icon">🐟</span>
                        </div>
                        <div className="trend-number">02</div>
                        <div className="trend-info">
                            <h3>Aquaponik</h3>
                            <p>Kombinasi budidaya ikan dan tanaman dalam sistem sirkulasi tertutup yang ramah lingkungan.</p>
                            <div className="trend-tags">
                                <span className="tag">Eco-Friendly</span>
                                <span className="tag">Inovatif</span>
                            </div>
                        </div>
                    </div>
                    <div className="trend-card">
                        <div className="trend-badge new">✨ New</div>
                        <div className="trend-icon-wrapper">
                            <span className="trend-icon">🏢</span>
                        </div>
                        <div className="trend-number">03</div>
                        <div className="trend-info">
                            <h3>Vertical Farming</h3>
                            <p>Bertani secara vertikal menggunakan rak bertingkat untuk memaksimalkan ruang terbatas.</p>
                            <div className="trend-tags">
                                <span className="tag">Hemat Ruang</span>
                                <span className="tag">Modern</span>
                            </div>
                        </div>
                    </div>
                    <div className="trend-card">
                        <div className="trend-badge future">🚀 Future</div>
                        <div className="trend-icon-wrapper">
                            <span className="trend-icon">📱</span>
                        </div>
                        <div className="trend-number">04</div>
                        <div className="trend-info">
                            <h3>Smart Garden</h3>
                            <p>Sistem berkebun otomatis dengan kontrol via smartphone untuk pemula yang sibuk.</p>
                            <div className="trend-tags">
                                <span className="tag">IoT</span>
                                <span className="tag">Otomatis</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tips & Trik */}
            <section className="artikel-section tips-section">
                <h2>💡 Tips & Trik</h2>
                <div className="tips-grid">
                    <div className="tip-card">
                        <div className="tip-icon">🌡️</div>
                        <h3>Kontrol Suhu Air</h3>
                        <p>Jaga suhu larutan nutrisi antara 18-24°C untuk pertumbuhan akar optimal.</p>
                    </div>
                    <div className="tip-card">
                        <div className="tip-icon">📊</div>
                        <h3>Cek pH Rutin</h3>
                        <p>Ukur pH larutan setiap hari. Idealnya antara 5.5-6.5 untuk penyerapan nutrisi maksimal.</p>
                    </div>
                    <div className="tip-card">
                        <div className="tip-icon">💨</div>
                        <h3>Sirkulasi Udara</h3>
                        <p>Gunakan kipas kecil untuk mencegah jamur dan memperkuat batang tanaman.</p>
                    </div>
                    <div className="tip-card">
                        <div className="tip-icon">🔄</div>
                        <h3>Ganti Nutrisi</h3>
                        <p>Kuras dan ganti larutan nutrisi setiap 1-2 minggu untuk mencegah penumpukan garam.</p>
                    </div>
                    <div className="tip-card">
                        <div className="tip-icon">✂️</div>
                        <h3>Pangkas Rutin</h3>
                        <p>Buang daun kuning dan akar mati untuk menjaga kesehatan tanaman.</p>
                    </div>
                    <div className="tip-card">
                        <div className="tip-icon">🌙</div>
                        <h3>Periode Gelap</h3>
                        <p>Berikan waktu istirahat 6-8 jam tanpa cahaya agar tanaman bisa "beristirahat".</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Artikel;
