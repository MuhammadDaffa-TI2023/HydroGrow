import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const handleNavClick = () => {
        closeMenu();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo" onClick={handleNavClick}>
                <img src="/logo.jpeg" alt="Trifecta" className="navbar-logo-image" />
                HydroGrow
            </Link>

            {/* Hamburger Menu Button */}
            <button
                className={`hamburger ${isMenuOpen ? 'active' : ''}`}
                onClick={toggleMenu}
                aria-label="Toggle navigation menu"
            >
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
            </button>

            <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
                <li>
                    <Link
                        to="/"
                        className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
                        onClick={handleNavClick}
                    >
                        Beranda
                    </Link>
                </li>
                <li>
                    <Link
                        to="/about"
                        className={`navbar-link ${location.pathname === '/about' ? 'active' : ''}`}
                        onClick={handleNavClick}
                    >
                        Tentang Hidroponik
                    </Link>
                </li>
                <li>
                    <Link
                        to="/step-by-step"
                        className={`navbar-link ${location.pathname === '/step-by-step' ? 'active' : ''}`}
                        onClick={handleNavClick}
                    >
                        Panduan Menanam
                    </Link>
                </li>
                <li>
                    <Link
                        to="/artikel"
                        className={`navbar-link ${location.pathname === '/artikel' ? 'active' : ''}`}
                        onClick={handleNavClick}
                    >
                        Artikel
                    </Link>
                </li>
            </ul>

            {/* Overlay for mobile menu */}
            {isMenuOpen && <div className="navbar-overlay" onClick={closeMenu}></div>}
        </nav>
    );
};

export default Navbar;
