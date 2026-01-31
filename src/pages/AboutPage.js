import React from 'react';
import '../styles/AboutPage.css';

function AboutPage() {
  return (
    <>
      <section className="service-detail-hero">
        <p>- من نحن ؟ -</p>
        <h1>منصة رواد</h1>
      </section>

      <div className="about-content">
        <div className="about-hero">
          <div className="about-text">
            <h2>رواد هي منصة رقمية متكاملة تهدف إلى مساعدة الشركات الصغيرة والمتوسطة</h2>
            <p>رواد هي منصة رقمية متكاملة تهدف إلى مساعدة الشركات الصغيرة والمتوسطة، ورواد الأعمال، وأصحاب المتاجع على بناء حضور رقمي قوي فعال. نقدم خدمات شاملة تشمل التسويق الرقمي، وتصميم وتطوير المواقع الإلكترونية، وإدارة وسائل التواصل الإجتماعي، وتطوير تطبيقات الجوال، إدارة صفحات السوشيال ميديا، إدارة الحملات الترويجية، وتحسين محركات البحث (SEO). مع التركيز على تقديم نتائج ملموسة وقابلة للقياس.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80" alt="Digital Marketing Book" />
        </div>
      </div>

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

export default AboutPage;
