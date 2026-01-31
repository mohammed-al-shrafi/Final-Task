import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h3>رواد</h3>
          <p>نجمع بين قوة الابتكار والتكنولوجيا لتقديم حلولاً رقمية متكاملة.نتميع بفريق عمل متخصص ومؤهل لتكون جناحك التقني !</p>
          <div className="social-links">
            <a href="https://wa.me/972592089037" target="_blank" rel="noopener noreferrer" aria-label="واتساب">📱</a>
            <a href="#" aria-label="فيسبوك">📘</a>
            <a href="#" aria-label="انستغرام">📷</a>
            <a href="mailto:qasembahaa2003@gmail.com" aria-label="بريد">✉️</a>
          </div>
        </div>
        <div className="footer-links">
          <h4>الصفحات</h4>
          <ul>
            <li><Link to="/">الرئيسية</Link></li>
            <li><Link to="/services">خدماتنا</Link></li>
            <li><Link to="/contact">تواصل معنا</Link></li>
            <li><Link to="/about">من نحن</Link></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>الشركة</h4>
          <ul>
            <li><a href="#">سياسة الخصوصية</a></li>
            <li><a href="#">البنود و الظروف</a></li>
          </ul>
          <h4 style={{marginTop: '2rem'}}>مجتمعنا</h4>
          <ul>
            <li><a href="#">مساعدة</a></li>
            <li><a href="#">الإستشارات المجانية</a></li>
            <li><a href="#">البريد الإلكتروني</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 رواد. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}

export default Footer;
