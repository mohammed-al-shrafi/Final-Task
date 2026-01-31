import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/HomePage.css';

function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1>منصة رواد</h1>
            <p>نجمع بين قوة الإبتكار والتكنولوجيا لتقديم حلولاً رقمية متكاملة تتميع بفريق عمل متخصص ومؤهل لتكون جناحك التقني !</p>
            <div className="hero-buttons">
              <button className="cta-button" onClick={() => navigate('/contact')}>ابدأ الآن</button>
              <button className="cta-button secondary" onClick={() => navigate('/about')}>اعرف المزيد</button>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" alt="Team meeting" />
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="section-title">
          <p>- خدماتنا -</p>
          <h2>يحتاج مشروعك التالي تصميم جيد<br/>ليجذب المستخدمين !</h2>
        </div>
        <div className="services-grid">
          <div className="service-card" onClick={() => navigate('/service/seo')}>
            <span className="service-number">01</span>
            <h3>تحسين محركات البحث</h3>
            <p>نرفع ظهور موقعك في نتائج البحث لزيادة الزيارات وتحقيق نمو مستدام</p>
          </div>
          <div className="service-card" onClick={() => navigate('/service/advertising')}>
            <span className="service-number">02</span>
            <h3>تصميم اعلانات</h3>
            <p>نخطط وننفذ حملات اعلانية مبتكرة تصل إلى جمهورك المستهدف</p>
          </div>
          <div className="service-card" onClick={() => navigate('/service/social')}>
            <span className="service-number">03</span>
            <h3>إدارة حسابات التواصل</h3>
            <p>نصنع محتوى جذاب يعكس هوية علامتك التجارية ويبني حسابتك بكفالية</p>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-container">
          <div className="features-image">
            <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80" alt="Business solutions" />
          </div>
          <div className="features-content">
            <p>- لماذا نحن ؟ -</p>
            <h2>نقدم حلول مبتكرة و موثوقة لتلبية احتياجات عملك بكفاءة و جودة عالية !</h2>
            <p>نحن لا نقدم خدمات تسويقية فحسب، بل نبني شراكات طويلة الأمد مع عملائنا من خلال توفير استراتيجيات مبتكرة وحلول فعّالة تساعدكم على النمو والنجاح في عالمكم الرقمي.</p>
            <button className="cta-button" onClick={() => navigate('/services')}>تعلّم المزيد</button>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="section-title">
          <p>- آراء عملائنا -</p>
          <h2>إيماناً في محاولتنا بأهم الثقة، نحن<br/>هنا لبناء مستقبلك الرقمي !</h2>
        </div>
        <div className="testimonial-card">
          <div className="testimonial-content">
            <p>" نحترم مع هذه الخدمة كانت استثنائية بكل معنى الكلمة حصلنا على مطلب التسويق والتصميم الجديد الواجهات والسرعة في التنفيذ والإلتزام بالجودة تحويل الكادي إلى واقع رائع! "</p>
          </div>
          <div className="testimonial-author">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" alt="سارة محمد" />
            <div className="testimonial-author-info">
              <h4>سارة محمد</h4>
              <p>مديرة شركة تقنية</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-container">
          <h2>هل تريد ان تصلك عروضنا ؟</h2>
          <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="البريد الإلكتروني" />
            <button type="submit">انضم إلينا</button>
          </form>
        </div>
      </section>
    </>
  );
}

export default HomePage;
