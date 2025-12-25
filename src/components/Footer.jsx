import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section brand">
                    <div className="footer-logo">
                        <img src="/logo.jpeg" alt="HydroGrow Logo" />
                        <span>HydroGrow</span>
                    </div>

                </div>

                <div className="footer-section">
                    <h4>Navigasi</h4>
                    <ul>
                        <li><Link to="/">Beranda</Link></li>
                        <li><Link to="/about">Tentang Hidroponik</Link></li>
                        <li><Link to="/step-by-step">Panduan Menanam</Link></li>
                        <li><Link to="/artikel">Artikel</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Panduan</h4>
                    <ul>
                        <li><a href="#">Alat & Bahan</a></li>
                        <li><a href="#">Sistem Hidroponik</a></li>
                        <li><a href="#">Cara Menanam</a></li>
                        <li><a href="#">Tips & Trik</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Kontak</h4>
                    <ul className="contact-info">
                        <li>📍 Jakarta, Indonesia</li>
                        <li>📧 info@hydrogrow.id</li>
                        <li>📞 +62 812-3456-7890</li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2024 HydroGrow. Semua hak cipta dilindungi.</p>

            </div>
        </footer>
    );
};

export default Footer;
