import React from 'react';
import './StepByStep.css';

const StepByStep = () => {
    return (
        <div className="step-page">
            <header className="step-header">
                <h1>Panduan Step-by-Step Hidroponik</h1>
                <p>Pelajari cara menanam tanaman sehat dengan sistem hidroponik dari dasar hingga panen.</p>
            </header>

            <section className="step-section">
                <h2>1. Alat & Bahan Dasar</h2>
                <div className="tools-grid">
                    <div className="tool-card">
                        <div className="tool-icon">🌱</div>
                        <h3>Bibit Tanaman</h3>
                        <p>Gunakan bibit berkualitas tinggi yang sesuai dengan kondisi lingkungan Anda.</p>
                    </div>
                    <div className="tool-card">
                        <div className="tool-icon">📦</div>
                        <h3>Wadah & Tray Semai</h3>
                        <p>Tempat awal untuk perkecambahan benih sebelum dipindahkan ke sistem.</p>
                    </div>
                    <div className="tool-card">
                        <div className="tool-icon">🪨</div>
                        <h3>Media Tanam</h3>
                        <p>Rockwool, cocopeat, atau sekam bakar sebagai penopang akar.</p>
                    </div>
                    <div className="tool-card">
                        <div className="tool-icon">🧪</div>
                        <h3>Nutrisi AB Mix</h3>
                        <p>Larutan nutrisi esensial yang mengandung unsur hara makro dan mikro.</p>
                    </div>
                    <div className="tool-card">
                        <div className="tool-icon">💧</div>
                        <h3>Air & TDS Meter</h3>
                        <p>Air bersih dengan kadar PPM yang terpantau menggunakan TDS Meter.</p>
                    </div>
                    <div className="tool-card">
                        <div className="tool-icon">☀️</div>
                        <h3>Pencahayaan</h3>
                        <p>Sinar matahari atau lampu grow light untuk fotosintesis optimal.</p>
                    </div>
                </div>
            </section>

            <section className="step-section">
                <h2>2. Sistem Hidroponik</h2>
                <div className="systems-grid">
                    <div className="system-card">
                        <div className="card-badge">Terpopuler</div>
                        <h3>Sistem NFT (Nutrient Film Technique)</h3>
                        <p>Air nutrisi dialirkan tipis (seperti film) secara berkelanjutan melewati akar tanaman.</p>
                        <ul className="card-features">
                            <li>Efisien air & nutrisi</li>
                            <li>Oksigenasi akar maksimal</li>
                            <li>Butuh aliran listrik konstan</li>
                        </ul>
                    </div>
                    <div className="system-card">
                        <h3>Sistem DFT (Deep Flow Technique)</h3>
                        <p>Akar tanaman terendam dalam genangan air nutrisi setinggi 2-5 cm.</p>
                        <ul className="card-features">
                            <li>Aman saat mati lampu</li>
                            <li>Populer untuk sayuran daun</li>
                            <li>Perlu sirkulasi air yang baik</li>
                        </ul>
                    </div>
                    <div className="system-card">
                        <h3>Sistem Wick (Sumbu)</h3>
                        <p>Sistem pasif yang menggunakan sumbu untuk mengalirkan nutrisi dari tandon ke akar.</p>
                        <ul className="card-features">
                            <li>Sangat mudah & murah</li>
                            <li>Cocok untuk pemula</li>
                            <li>Tidak butuh pompa</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="step-section">
                <div className="section-card dark">
                    <h2>3. Cara Menanam Untuk Pemula</h2>
                    <div className="guide-steps">
                        <div className="guide-step">
                            <div className="step-image-container">
                                <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=400&auto=format&fit=crop" alt="Pilih Benih" className="step-img" />
                            </div>
                            <div className="step-number">01</div>
                            <div className="step-info">
                                <h3>Pilih Benih</h3>
                                <p>Mulai dengan tanaman yang mudah seperti selada, pakcoy, atau kangkung.</p>
                            </div>
                        </div>
                        <div className="guide-step">
                            <div className="step-image-container">
                                <img src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=400&auto=format&fit=crop" alt="Persiapan Rockwool" className="step-img" />
                            </div>
                            <div className="step-number">02</div>
                            <div className="step-info">
                                <h3>Persiapan Rockwool</h3>
                                <p>Potong rockwool ukuran 2.5x2.5 cm dan basahi dengan air biasa.</p>
                            </div>
                        </div>
                        <div className="guide-step">
                            <div className="step-image-container">
                                <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=400&auto=format&fit=crop" alt="Penyemaian" className="step-img" />
                            </div>
                            <div className="step-number">03</div>
                            <div className="step-info">
                                <h3>Penyemaian</h3>
                                <p>Masukkan benih ke lubang rockwool dan letakkan di tempat gelap hingga pecah benih.</p>
                            </div>
                        </div>
                        <div className="guide-step">
                            <div className="step-image-container">
                                <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=400&auto=format&fit=crop" alt="Kenalkan Sinar Matahari" className="step-img" />
                            </div>
                            <div className="step-number">04</div>
                            <div className="step-info">
                                <h3>Kenalkan Sinar Matahari</h3>
                                <p>Segera jemur semaian saat mulai tumbuh daun agar tidak terjadi kutilang (kurus tinggi langsing).</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="step-section">
                <h2>4. Tahapan Tanam (Semai → Panen)</h2>
                <div className="stages-grid">
                    <div className="stage-card stage-1">
                        <div className="stage-icon">🌱</div>
                        <div className="stage-week">Minggu 1</div>
                        <h3>Pembenihan (Semai)</h3>
                        <p>Proses pecah benih hingga muncul 2 daun lembaga. Pastikan media tetap lembab.</p>
                        <div className="stage-tag">Awal Perjalanan</div>
                    </div>
                    <div className="stage-card stage-2">
                        <div className="stage-icon">🌿</div>
                        <div className="stage-week">Minggu 2</div>
                        <h3>Pembibitan</h3>
                        <p>Tanaman mulai tumbuh daun sejati. Mulai berikan nutrisi AB Mix dosis rendah (300-500 PPM).</p>
                        <div className="stage-tag">Nutrisi Awal</div>
                    </div>
                    <div className="stage-card stage-3">
                        <div className="stage-icon">🪴</div>
                        <div className="stage-week">Minggu 3-4</div>
                        <h3>Pertumbuhan</h3>
                        <p>Pindahkan ke sistem hidroponik utama. Naikkan dosis nutrisi (800-1200 PPM).</p>
                        <div className="stage-tag">Fase Kritis</div>
                    </div>
                    <div className="stage-card stage-4">
                        <div className="stage-icon">🥬</div>
                        <div className="stage-week">Minggu 5-6</div>
                        <h3>Panen</h3>
                        <p>Ukuran tanaman sudah maksimal dan siap dipanen. Nikmati sayuran segar bebas pestisida!</p>
                        <div className="stage-tag">Hasil Panen</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default StepByStep;
