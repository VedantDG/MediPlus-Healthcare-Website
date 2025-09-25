import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from '../images/logo.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Header = () => {
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsSticky(true)
            } else {
                setIsSticky(false)
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <header className={isSticky ? 'sticky' : ''}>
            <div className="top-menu">
                <nav className="navbar navbar-expand-lg navbar-light">
                    <div className="container">
                        <a className="navbar-brand" href="#" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
                            <img src={logo} alt="LOGO"/>
                        </a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                            aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNav">
                            <ul className="navbar-nav ms-auto">
                                <li className="nav-item">
                                    <a className="nav-link" href="#" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#" onClick={(e) => { e.preventDefault(); scrollToSection('different-services'); }}>Services</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#" onClick={(e) => { e.preventDefault(); scrollToSection('subscribe'); }}>Subscribe Us</a>
                                </li>
                                <li className="nav-item">
                                    <button className="btn btn-outline-success button-mediplus" onClick={() => scrollToSection('appointment')}>Get Appointment</button>
                                </li>
                                <li className="nav-item">
                                    <Link className="btn btn-outline-success button-mediplus" to="/appointments">Show Appointments</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;

