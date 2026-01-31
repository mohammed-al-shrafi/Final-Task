import React from 'react';
import '../styles/ContactPage.css';

function ContactPage() {
  return (
    <>
      <section className="service-detail-hero">
        <p>- تواصل معنا -</p>
        <h1>تواصل معنا</h1>
      </section>

      <div className="contact-section">
        <div className="contact-info">
          <div className="map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13574.863285568735!2d35.26273!3d32.22111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ce1b6c2fb7cc3%3A0x5b2c99fb365e782f!2sNablus!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
              allowFullScreen=""
              loading="lazy"
              title="موقعنا"
            ></iframe>
          </div>
          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-item-icon">📍</div>
              <div className="contact-item-text">
                <h4>فلسطين، غزة</h4>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">📞</div>
              <div className="contact-item-text">
                <h4>+972 59-123-4567</h4>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">✉️</div>
              <div className="contact-item-text">
                <h4>example@gmail.com</h4>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>تواصل معنا !</h2>
          <p style={{marginBottom: '2rem', opacity: 0.9}}>نحن هنا لمساعدتك، فلا تتردد في التواصل و الإستفسار!</p>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <input type="text" placeholder="ادخل اسمك من فضلك" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="ادخل البريد الإلكتروني" required />
            </div>
            <div className="form-group">
              <textarea placeholder="اكتب رسالتك..." required></textarea>
            </div>
            <button type="submit" className="submit-btn">أرسل</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default ContactPage;
