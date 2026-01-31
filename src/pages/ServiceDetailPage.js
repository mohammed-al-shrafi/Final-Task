import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ServiceDetailPage.css';

function ServiceDetailPage({ service }) {
  const navigate = useNavigate();
  
  const serviceData = {
    'digital-marketing': {
      title: 'التسويق الإلكتروني',
      subtitle: 'التسويق الإلكتروني يضمن لمشروعك حضوراً قوياً ونتائج قابلة للقياس!',
      images: [
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80',
        'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80',
        'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
        'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c5e3?w=600&q=80'
      ],
      activeService: 'digital-marketing'
    },
    'social': {
      title: 'إدارة صفحات السوشيال ميديا',
      subtitle: 'تصاميم السوشيال ميديا المميزة سبب في جذب المتابعين لمنتجاتك!',
      images: [
        'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80',
        'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&q=80',
        'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=600&q=80',
        'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&q=80',
        'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80',
        'https://images.unsplash.com/photo-1611162618479-ee3d24aaef0b?w=600&q=80'
      ],
      activeService: 'social'
    },
    'advertising': {
      title: 'إدارة الحملات الترويجية',
      subtitle: 'إدارة الحملات الترويجية تضمن استثمار ميزانيتك الإعلانية بأفضل النتائج!',
      images: [
        'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&q=80',
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80',
        'https://images.unsplash.com/photo-1526378800651-c32d170fe6f4?w=600&q=80',
        'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
        'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&q=80',
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80'
      ],
      activeService: 'advertising'
    },
    'website': {
      title: 'إنشاء المواقع الإلكترونية',
      subtitle: 'خدمة إنشاء المواقع الإلكترونية هي حجر الأساس لأي مشروع يسعى للنجاح في العالم الرقمي!',
      images: [
        'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80',
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
        'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&q=80',
        'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80',
        'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&q=80',
        'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=600&q=80'
      ],
      activeService: 'website'
    },
    'seo': {
      title: 'تحسين محركات البحث SEO',
      subtitle: 'خدمة SEO تضمن لموقعك الظهور في المكان الصحيح أمام الجمهور الصحيح!',
      images: [
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
        'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c5e3?w=600&q=80',
        'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80',
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80',
        'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80'
      ],
      activeService: 'seo'
    }
  };

  const data = serviceData[service];

  return (
    <>
      <section className="service-detail-hero">
        <p>- {data.title} -</p>
        <h1>{data.subtitle}</h1>
      </section>

      <div className="gallery-grid">
        {data.images.map((img, index) => (
          <div key={index} className="gallery-item">
            <img src={img} alt={`${data.title} ${index + 1}`} />
          </div>
        ))}
      </div>

      <section className="services-section">
        <div className="section-title">
          <p>- خدماتنا -</p>
          <h2>تتقد خدماتنا المميزة و الرائدة في مجال<br/>التسويق الرقمي !</h2>
        </div>
        <div className="services-cards-grid">
          <div className={`service-box ${data.activeService === 'social' ? 'active' : ''}`}
               onClick={() => navigate('/service/social')}>
            <h3>إدارة صفحات سوشيال ميديا</h3>
          </div>
          <div className={`service-box ${data.activeService === 'digital-marketing' ? 'active' : ''}`}
               onClick={() => navigate('/service/digital-marketing')}>
            <h3>التسويق الإلكتروني</h3>
          </div>
          <div className={`service-box ${data.activeService === 'website' ? 'active' : ''}`}
               onClick={() => navigate('/service/website')}>
            <h3>إنشاء المواقع الإلكترونية</h3>
          </div>
          <div className={`service-box ${data.activeService === 'advertising' ? 'active' : ''}`}
               onClick={() => navigate('/service/advertising')}>
            <h3>إدارة الحملات الترويجية</h3>
          </div>
          <div className={`service-box wide ${data.activeService === 'seo' ? 'active' : ''}`}
               onClick={() => navigate('/service/seo')}>
            <h3>تحسين محركات البحث SEO</h3>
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

export default ServiceDetailPage;
