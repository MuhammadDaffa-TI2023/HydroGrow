import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-container">
            {/* Header */}
            <header className="about-header">
                <h1 className="about-title">Tentang Hidroponik</h1>
                <p className="about-subtitle">
                    Menyelami lebih dalam dunia pertanian modern tanpa tanah yang efisien dan berkelanjutan.
                </p>
            </header>

            {/* Apa itu Hidroponik */}
            <section className="about-section">
                <div className="section-flex">
                    <div className="text-content">
                        <h2 className="h2-title">Apa itu Hidroponik?</h2>
                        <br /><br />
                        <p className="paragraph">
                            <strong>Hidroponik</strong> adalah teknik budidaya tanaman yang memanfaatkan air sebagai media tanam utama dengan menekankan pada pemenuhan kebutuhan nutrisi bagi tanaman. Kata ini berasal dari bahasa Yunani, <em>hydro</em> yang berarti air dan <em>ponos</em> yang berarti daya atau kerja.
                        </p>
                        <p className="paragraph">
                            Berbeda dengan penanaman konvensional di tanah, hidroponik tidak mengandalkan tanah untuk menyediakan nutrisi. Sebaliknya, akar tanaman bersentuhan langsung dengan larutan nutrisi yang dilarutkan dalam air, atau melalui media inert seperti rockwool, arang sekam, atau kerikil yang menopang akar.
                        </p>
                    </div>
                    <div className="visual-content">
                        <div className="visual-box">
                            <span className="visual-icon">💧🌱</span>
                            <h3>Tanpa Tanah</h3>
                            <p>Nutrisi langsung ke akar</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Manfaat Berkebun Hidroponik */}
            <section className="about-section">
                <h2 className="h2-title" style={{ textAlign: 'center', display: 'block' }}>Manfaat Berkebun Hidroponik</h2>
                <p className="paragraph" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
                    Mengapa metode ini semakin populer di seluruh dunia? Berikut adalah keuntungan utama sistem hidroponik.
                </p>

                <div className="benefits-grid">
                    <div className="benefit-card">
                        <span className="benefit-icon">🚀</span>
                        <h3 className="benefit-title">Pertumbuhan Optimal</h3>
                        <p className="benefit-desc">
                            Tanaman tumbuh hingga 50% lebih cepat karena tidak perlu membuang energi mencari nutrisi di dalam tanah.
                        </p>
                    </div>

                    <div className="benefit-card">
                        <span className="benefit-icon">🏢</span>
                        <h3 className="benefit-title">Efisien Lahan</h3>
                        <p className="benefit-desc">
                            Bisa dilakukan di lahan sempit, vertikal, indoor, maupun outdoor. Solusi sempurna untuk pertanian perkotaan.
                        </p>
                    </div>

                    <div className="benefit-card">
                        <span className="benefit-icon">🌊</span>
                        <h3 className="benefit-title">Hemat Air</h3>
                        <p className="benefit-desc">
                            Menggunakan air hingga 90% lebih sedikit dibandingkan pertanian konvensional karena air didaur ulang dalam sistem.
                        </p>
                    </div>

                    <div className="benefit-card">
                        <span className="benefit-icon">🥗</span>
                        <h3 className="benefit-title">Hasil Bersih & Sehat</h3>
                        <p className="benefit-desc">
                            Produk yang dihasilkan cenderung lebih bersih, bebas dari penyakit tular tanah, dan meminimalisir penggunaan pestisida.
                        </p>
                    </div>

                    <div className="benefit-card">
                        <span className="benefit-icon">🔧</span>
                        <h3 className="benefit-title">Perawatan Mudah</h3>
                        <p className="benefit-desc">
                            Tidak perlu mencangkul, menyiangi gulma, atau menyiram tanaman secara manual setiap hari.
                        </p>
                    </div>

                    <div className="benefit-card">
                        <span className="benefit-icon">🌤️</span>
                        <h3 className="benefit-title">Tanam Sepanjang Tahun</h3>
                        <p className="benefit-desc">
                            Dengan sistem indoor, Anda bisa menanam berbagai jenis tanaman tanpa bergantung pada musim.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
