import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ServicesPage.css';

function ServicesPage() {
  const navigate = useNavigate();

  return (
    <>
      <section className="service-detail-hero">
        <p>- خدماتنا -</p>
        <h1>تتقد خدماتنا المميزة و الرائدة في مجال<br/>التسويق الرقمي !</h1>
      </section>

      <div className="services-cards-grid">
        <div className="service-box" onClick={() => navigate('/service/digital-marketing')}>
          <h3>التسويق الإلكتروني</h3>
        </div>
        <div className="service-box" onClick={() => navigate('/service/social')}>
          <h3>إدارة صفحات سوشيال ميديا</h3>
        </div>
        <div className="service-box" onClick={() => navigate('/service/website')}>
          <h3>إنشاء المواقع الإلكترونية</h3>
        </div>
        <div className="service-box" onClick={() => navigate('/service/advertising')}>
          <h3>إدارة الحملات الترويجية</h3>
        </div>
        <div className="service-box wide" onClick={() => navigate('/service/seo')}>
          <h3>تحسين محركات البحث SEO</h3>
        </div>
      </div>

      <section className="services-section">
        <div className="section-title">
          <p>- خدماتنا -</p>
          <h2>يحتاج مشروعك الجديد إلى تسويق جيد<br/>ليصبح من مجرد فكرة إلى بداية مشرقة !</h2>
        </div>
        <div className="services-grid">
          <div className="service-card" onClick={() => navigate('/service/seo')}>
            <span className="service-number">01</span>
            <h3>تحسين محركات البحث SEO</h3>
            <p>نرفع ظهور موقعك في نتائج البحث لزيادة الزيارات وتحقيق نمو مستدام</p>
            <button className="cta-button" onClick={(e) => {e.stopPropagation(); navigate('/service/seo');}}>اطلب تصميمك الآن !</button>
          </div>
          <div className="service-card" onClick={() => navigate('/service/advertising')}>
            <span className="service-number">02</span>
            <h3>إدارة الحملات الإعلانية</h3>
            <p>نخطط وننفذ حملات اعلانية مبتكرة تصل إلى جمهورك المستهدف</p>
            <button className="cta-button" onClick={(e) => {e.stopPropagation(); navigate('/service/advertising');}}>اطلب تصميمك الآن !</button>
          </div>
          <div className="service-card" onClick={() => navigate('/service/social')}>
            <span className="service-number">03</span>
            <h3>إدارة حسابات التواصل</h3>
            <p>نصنع محتوى جذاب يعكس هوية علامتك التجارية ويبني حسابتك بكفالية</p>
            <button className="cta-button" onClick={(e) => {e.stopPropagation(); navigate('/service/social');}}>اطلب تصميمك الآن !</button>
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

export default ServicesPage;
