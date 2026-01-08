import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section brand">
                    <h2>Prayatna 3.0</h2>
                    <p>ATTEMPT . INNOVATE . SUCCEED  </p>
                </div>

                <div className="footer-section links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#sponsors">Sponsors</a></li>
                        <li><a href="#prizes">Prizes</a></li>
                        <li><a href="#timeline">Timeline</a></li>
                        <li><a href="#faq">FAQ</a></li>
                    </ul>
                </div>

                <div className="footer-section social">
                    <h3>Connect With Us</h3>
                    <div className="social-links">
                        <a href="https://www.instagram.com/aitr_acm/" className="social-icon">Instagram</a>
                        <a href="https://www.linkedin.com/company/acm-aitr/" className="social-icon">LinkedIn</a>
                        <a href="https://x.com/AITR_ACM" className="social-icon">Twitter</a>
                    </div>
                </div>

                <div className="footer-section contact">
                    <h3>Contact Us</h3>
                    <p>Acropolis Institute of Technology and Research</p>
                    <p>Indore, Madhya Pradesh</p>
                    <p>Email: aitr.acm@acropolis.in</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2025 AITR ACM Student Chapter. All rights reserved.</p>
                <p>Designed with ❤️ by Web Team AITR ACM</p>
            </div>
        </footer>
    );
};

export default Footer;
