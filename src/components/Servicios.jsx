import Swal from 'sweetalert2';

export default function Servicios() {
  const handleCardClick = (title, text) => {
    Swal.fire({
      title: title,
      html: `
        <div style="font-size: 1.05rem; line-height: 1.7; text-align: left; margin-top: 15px; color: #e2e8f0;">
          ${text}
        </div>
      `,
      background: '#0d1321',
      color: '#fff',
      confirmButtonText: 'Cerrar',
      confirmButtonColor: '#3A86FF',
      customClass: {
        popup: 'rounded-4 border border-secondary',
        title: 'text-start'
      }
    });
  };

  return (
    <section id="servicios" className="py-5 position-relative">
      <div className="container py-5">
        <div className="text-center mb-5 pb-3">
          <h2 className="display-3 font-heading fw-bold">Soluciones de <span className="text-neon-blue">Alto Nivel</span></h2>
          <p className="text-secondary-vl fs-4 mt-3 mb-2">Desde la identidad visual hasta la infraestructura de software.</p>
          <p className="text-neon-blue fs-5 fw-bold" style={{ textShadow: '0 0 10px rgba(0,229,255,0.2)' }}>
            Diseñamos y desarrollamos todo a la medida, de acuerdo a las necesidades y presupuesto de tu proyecto.
          </p>
        </div>
        
        <div className="row g-5">
          <div className="col-md-4">
            <div 
              className="card-service card-service-web p-5 h-100" 
              style={{ cursor: 'pointer' }}
              onClick={() => handleCardClick(
                'Diseño Web (Code)',
                'Creamos plataformas digitales robustas desde cero utilizando las tecnologías más modernas y código limpio (HTML5, CSS3, JavaScript, React). No usamos plantillas prefabricadas, lo que garantiza que tu sitio web será único, ultrarrápido y optimizado para los motores de búsqueda (SEO). Además, integramos herramientas de Inteligencia Artificial para optimizar el rendimiento y ofrecer interacciones más inteligentes. Ideal para Landing Pages de alta conversión, tiendas en línea (E-commerce) y aplicaciones web progresivas.'
              )}
            >
              <div className="icon-box-blue position-relative z-1 mb-4" style={{ width: '60px', height: '60px', fontSize: '28px' }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
              </div>
              <h3 className="font-heading mb-4 position-relative z-1 fs-2">Diseño Web (Code)</h3>
              <p className="text-secondary-vl position-relative z-1" style={{ fontSize: '22px', lineHeight: '1.6' }}>
                Maquetación y programación de páginas web a través de código. Creamos landing pages, tiendas y portales interactivos apoyados con Inteligencia Artificial para una mayor rapidez.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div 
              className="card-service card-service-design p-5 h-100" 
              style={{ borderColor: 'rgba(58,134,255,0.3)', cursor: 'pointer' }}
              onClick={() => handleCardClick(
                'Logotipos e Imagen Corporativa',
                'Construimos la personalidad gráfica de tu marca para que destaque visualmente en cualquier medio. Nuestro equipo creativo elabora logotipos memorables, paletas de colores exclusivas, tipografías personalizadas y manuales de identidad corporativa (Brandbook). Todo este proceso se realiza con software líder en la industria como Adobe Illustrator, Photoshop y Corel Draw, garantizando formatos escalables y listos tanto para impresión de alta calidad como para uso digital y redes sociales.'
              )}
            >
              
              <div className="brand-logo-bg-container">
                <div className="brand-logo-badge" style={{ background: '#001E36', color: '#31A8FF', border: '3px solid #31A8FF', width: '130px', height: '130px', fontSize: '50px' }}>Ps</div>
                <div className="brand-logo-badge" style={{ background: '#330000', color: '#FF9A00', border: '3px solid #FF9A00', width: '130px', height: '130px', fontSize: '50px' }}>Ai</div>
                <div className="brand-logo-badge" style={{ background: 'linear-gradient(45deg, #00C4CC, #7D2AE8)', color: 'white', width: '130px', height: '130px', fontSize: '65px', fontStyle: 'italic', letterSpacing: '-2px' }}>C</div>
                <div className="brand-logo-badge" style={{ background: '#000', color: '#00FF00', border: '3px solid #00FF00', width: '130px', height: '130px', fontSize: '32px', borderRadius: '50%' }}>Corel</div>
              </div>

              <div className="icon-box-orange position-relative z-1 mb-4" style={{ width: '60px', height: '60px', fontSize: '28px' }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>
              </div>

              <h3 className="font-heading mb-4 position-relative z-1 fs-2">Logotipos e Imagen Corporativa</h3>
              <p className="text-secondary-vl position-relative z-1" style={{ fontSize: '22px', lineHeight: '1.6' }}>
                Diseñamos la imagen de tu empresa, creación de logotipos, branding y material publicitario utilizando herramientas líderes como Corel Draw, Illustrator y Photoshop.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div 
              className="card-service card-service-ai p-5 h-100"
              style={{ cursor: 'pointer' }}
              onClick={() => handleCardClick(
                'Soluciones a Medida',
                'Entendemos que cada negocio es un mundo diferente con desafíos únicos. Por ello, ofrecemos consultoría tecnológica y desarrollo de software personalizado para resolver tus problemas específicos. Ya sea que necesites automatizar procesos internos, crear un sistema de reservas, un panel de administración (Dashboard) o integrar APIs de terceros, nosotros lo codificamos a tu medida. Todo bajo una arquitectura escalable que crecerá a la par de tu empresa.'
              )}
            >
              <div className="icon-box-blue position-relative z-1 mb-4" style={{ width: '60px', height: '60px', fontSize: '28px' }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3 className="font-heading mb-4 position-relative z-1 fs-2">Soluciones a Medida</h3>
              <p className="text-secondary-vl position-relative z-1" style={{ fontSize: '22px', lineHeight: '1.6' }}>
                Desarrollamos cada proyecto de forma personalizada. Hacemos todo a tu medida y conforme a las necesidades específicas de tu negocio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
