export default function Portafolio() {
  return (
    <section id="portafolio" className="py-5 position-relative">
      <div className="container py-5">
        <h2 className="display-6 font-heading mb-5">Proyectos <span className="text-neon-blue">Destacados</span></h2>
        
        <div className="bento-grid">
          
          <a href="#" className="bento-item span-2 row-span-2">
            <div className="bento-bg-image" style={{ backgroundImage: "url('/img/mockup_page1.png')" }}></div>
            <div className="bento-overlay"></div>
            <div className="bento-content">
              <span className="badge bg-dark border border-secondary mb-3 px-3 py-2 font-heading" style={{ color: 'var(--vl-neon-blue)' }}>Desarrollo Web</span>
              <h3 className="text-white font-heading">E-Commerce Gaming</h3>
              <p className="text-secondary-vl m-0" style={{ fontSize: '14px' }}>Desarrollado con HTML, CSS, JS puro y pasarela de pagos integrada. +40% en conversiones.</p>
            </div>
          </a>

          <a href="#" className="bento-item">
            <div className="bento-bg-image" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80')" }}></div>
            <div className="bento-overlay"></div>
            <div className="bento-content">
              <span className="badge bg-dark border border-secondary mb-2 px-2 font-heading" style={{ color: 'var(--vl-neon-orange)' }}>Identidad Visual</span>
              <h4 className="text-white font-heading">Branding Institucional</h4>
              <p className="text-secondary-vl m-0" style={{ fontSize: '14px' }}>Rediseño de logotipo y manual de identidad visual corporativa.</p>
            </div>
          </a>

          <a href="#" className="bento-item row-span-2">
            <div className="bento-bg-image" style={{ backgroundImage: "url('/img/mockup_mobile.png')" }}></div>
            <div className="bento-overlay"></div>
            <div className="bento-content">
              <span className="badge bg-dark border border-secondary mb-2 px-2 font-heading" style={{ color: 'var(--vl-neon-blue)' }}>Web App</span>
              <h4 className="text-white font-heading">Dashboard Financiero</h4>
              <p className="text-secondary-vl m-0" style={{ fontSize: '14px' }}>Interfaz de usuario para análisis de datos en tiempo real.</p>
            </div>
          </a>

          <a href="#" className="bento-item">
            <div className="bento-bg-image" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80')" }}></div>
            <div className="bento-overlay"></div>
            <div className="bento-content">
              <span className="badge bg-dark border border-secondary mb-2 px-2 font-heading" style={{ color: 'var(--vl-neon-blue)' }}>Soporte</span>
              <h4 className="text-white font-heading">Mantenimiento Web</h4>
              <p className="text-secondary-vl m-0" style={{ fontSize: '14px' }}>Asesoría y actualización de servidores veloces.</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
