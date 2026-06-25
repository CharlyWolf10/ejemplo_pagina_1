# Resumen del Proyecto: VectorLab (Ejemplo Página 1)

Este documento contiene el código fuente de los archivos principales del proyecto hasta el momento. Puedes copiar y pegar este contenido para replicarlo en el otro proyecto.

## 1. `index.html` (Raíz del proyecto)
```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/png" href="/img/vectorlabletras.png" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>VectorLab | Agencia Digital y Visual</title>
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Outfit:wght@500;700;800&display=swap" rel="stylesheet">
    
    <!-- Bootstrap 5 CDN -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    
    <!-- SweetAlert2 CDN -->
    <link href="https://cdn.jsdelivr.net/npm/sweetalert2@11/dist/sweetalert2.min.css" rel="stylesheet">
  </head>
  <body>
    <!-- Matrix Code Background Canvas -->
    <canvas id="code-bg"></canvas>
    
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
    
    <!-- Scripts CDN -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
  </body>
</html>
```

## 2. `src/App.jsx`
```jsx
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Servicios from './components/Servicios';
import Portafolio from './components/Portafolio';
import Contacto from './components/Contacto';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const canvas = document.getElementById('code-bg');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width, height;
    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    const codeSnippets = ['< />', '{ }', 'function()', '=>', '0101', 'const', 'let', 'import', 'npm run', 'Git', 'CSS', 'JS'];
    const particles = [];
    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        text: codeSnippets[Math.floor(Math.random() * codeSnippets.length)],
        speed: 0.3 + Math.random() * 0.7,
        size: 14 + Math.random() * 16,
        opacity: 0.1 + Math.random() * 0.2
      });
    }

    let animationFrameId;

    function animate() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#00e5ff';
      
      particles.forEach(p => {
        ctx.globalAlpha = p.opacity;
        ctx.font = `${p.size}px 'Outfit', sans-serif`;
        ctx.fillText(p.text, p.x, p.y);
        p.y -= p.speed;
        if (p.y < -50) {
          p.y = height + 50;
          p.x = Math.random() * width;
        }
      });
      animationFrameId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Servicios />
      <Portafolio />
      <Contacto />
      <Footer />
    </>
  );
}

export default App;
```

## 3. `src/components/Navbar.jsx`
```jsx
export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg vl-navbar fixed-top py-3">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2" href="#">
          <img src="/img/lobo.png" alt="VectorLab Icon" className="vector-logo-nav" />
          <img src="/img/vectorlabletras.png" alt="VectorLab" style={{ height: '24px', objectFit: 'contain' }} />
        </a>
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#vlNavbar">
          <span style={{ color: 'white' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </span>
        </button>
        <div className="collapse navbar-collapse" id="vlNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-3">
            <li className="nav-item">
              <a className="nav-link nav-link-vl" href="#servicios">Servicios</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-vl" href="#portafolio">Portafolio</a>
            </li>
            <li className="nav-item ms-lg-3">
              <a className="btn btn-neon-blue" style={{ padding: '8px 20px' }} href="#contacto">Hagamos Equipo</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
```

## 4. `src/components/Hero.jsx`
```jsx
export default function Hero() {
  return (
    <section className="hero-section">
      <div className="ambient-glow glow-blue hero-blob-1"></div>
      <div className="ambient-glow glow-orange hero-blob-2"></div>
      
      <div className="container position-relative z-1">
        <div className="row align-items-center justify-content-between gy-5">
          <div className="col-lg-6">
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-4" style={{ border: '1px solid rgba(0,229,255,0.3)', background: 'rgba(0,229,255,0.05)' }}>
              <span className="spinner-grow spinner-grow-sm text-neon-blue" role="status" style={{ width: '8px', height: '8px' }}></span>
              <span className="text-neon-blue font-heading" style={{ fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase' }}>Agencia Digital & IA</span>
            </div>
            
            <h1 className="display-3 font-heading mb-4 text-white">
              Diseñamos el <br/>futuro <span className="text-neon-blue">Digital</span> y <span className="text-neon-orange">Visual</span>
            </h1>
            
            <p className="fs-5 text-secondary-vl mb-5" style={{ maxWidth: '540px', lineHeight: '1.6' }}>
              Fusionamos la creatividad del diseño gráfico con el poder del código puro. Creamos experiencias web de alto impacto potenciadas por Inteligencia Artificial. Utilizamos las herramientas líderes de diseño (Corel Draw, Illustrator, Photoshop) para crear una identidad visual irresistible para tu marca.
            </p>
            
            <div className="d-flex flex-wrap gap-3 mb-5">
              <a href="#contacto" className="btn btn-neon-blue">Cotizar Proyecto</a>
              <a href="#portafolio" className="btn btn-neon-orange">Ver Portafolio</a>
            </div>
            
            <div className="d-flex flex-wrap gap-2">
              <span className="tech-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg> Código a Medida</span>
              <span className="tech-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> IA</span>
              <span className="tech-pill"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 3"></path></svg> Corel Draw & Adobe CC</span>
            </div>
          </div>
          
          <div className="col-lg-6 text-center">
            <div className="code-window-wrapper">
              
              <div className="web-window">
                <div className="window-header">
                  <div className="dots"><span></span><span></span><span></span></div>
                  <div className="url-bar">vectorlab.com</div>
                </div>
                <div className="web-content text-center" style={{ paddingTop: '25px' }}>
                  <img src="/img/vectorlabletras.png" alt="VectorLab" style={{ width: '130px', marginBottom: '15px', filter: 'drop-shadow(0 0 10px rgba(0, 229, 255, 0.4))' }} />
                  <div style={{ height: '35px', background: 'rgba(0, 229, 255, 0.1)', borderRadius: '8px', margin: '0 20px 10px' }}></div>
                  <div style={{ height: '25px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', margin: '0 20px' }}></div>
                </div>
              </div>

              <div className="code-window text-start">
                <div className="window-header">
                  <div className="dots"><span></span><span></span><span></span></div>
                  <div className="file-name">~/vectorlab/index.js</div>
                </div>
                <div className="code-content">
                  <span className="keyword">const</span> <span className="variable">vectorlab</span> <span className="operator">=</span> {'{'}<br/>
                  &nbsp;&nbsp;<span className="property">motto</span>: <span className="string">"¡Diseñamos el futuro digital!"</span>,<br/>
                  &nbsp;&nbsp;<span className="property">goal</span>: <span className="string">"Código puro y creatividad"</span>,<br/>
                  &nbsp;&nbsp;<span className="property">team</span>: <span className="string">"Calidad y alto impacto"</span><br/>
                  {'}'};<br/><br/>
                  <span className="variable">vectorlab</span>.<span className="method">execute</span>();
                </div>
                <div className="window-footer d-flex justify-content-between">
                  <span>NORMAL</span>
                  <span>UTF-8 &nbsp; JavaScript</span>
                </div>
              </div>

              <div className="floating-badge text-start">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <div>
                  <span className="badge-title">CALIDAD</span>
                  <span className="badge-subtitle">Excepcional</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

## 5. `src/components/Servicios.jsx`
```jsx
export default function Servicios() {
  return (
    <section id="servicios" className="py-5 position-relative">
      <div className="container py-5">
        <div className="text-center mb-5 pb-3">
          <h2 className="display-3 font-heading fw-bold">Soluciones de <span className="text-neon-blue">Alto Nivel</span></h2>
          <p className="text-secondary-vl fs-4 mt-3">Desde la identidad visual hasta la infraestructura de software.</p>
        </div>
        
        <div className="row g-5">
          <div className="col-md-4">
            <div className="card-service card-service-web p-5 h-100">
              <div className="icon-box-blue position-relative z-1 mb-4" style={{ width: '60px', height: '60px', fontSize: '28px' }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
              </div>
              <h3 className="font-heading mb-4 position-relative z-1 fs-2">Diseño Web (Code)</h3>
              <p className="text-secondary-vl position-relative z-1" style={{ fontSize: '22px', lineHeight: '1.6' }}>
                Maquetación y programación de páginas web a través de código. Creamos landing pages, tiendas y portales interactivos.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card-service card-service-design p-5 h-100" style={{ borderColor: 'rgba(58,134,255,0.3)' }}>
              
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
            <div className="card-service card-service-ai p-5 h-100">
              <div className="icon-box-blue position-relative z-1 mb-4" style={{ width: '60px', height: '60px', fontSize: '28px' }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              </div>
              <h3 className="font-heading mb-4 position-relative z-1 fs-2">Generación con IA</h3>
              <p className="text-secondary-vl position-relative z-1" style={{ fontSize: '22px', lineHeight: '1.6' }}>
                Implementamos procesos apoyados en inteligencia artificial para maximizar la creatividad y acelerar los tiempos de entrega.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

## 6. `src/components/Portafolio.jsx`
```jsx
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
```

## 7. `src/components/Contacto.jsx`
```jsx
import { useState } from 'react';
import Swal from 'sweetalert2';

export default function Contacto() {
  const [activeTab, setActiveTab] = useState('empresa');

  const sendWhatsApp = (telefono, mensaje) => {
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  const showSuccessAlert = (titleColor) => {
    Swal.fire({
      icon: 'success',
      title: `<span style="color:${titleColor}; text-shadow: 0 0 10px ${titleColor}88;">¡Mensaje recibido!</span>`,
      text: 'Nos pondremos en contacto contigo en menos de 24 horas.',
      background: 'var(--vl-bg-elevated)',
      color: 'var(--vl-text)',
      confirmButtonColor: titleColor,
      customClass: {
        popup: 'border border-secondary rounded-4',
        title: 'font-heading'
      }
    });
  };

  const handleEmpresaSubmit = (e) => {
    e.preventDefault();
    const nombre = e.target.empresaNombre.value;
    const representante = e.target.empresaRepresentante.value;
    const correo = e.target.empresaCorreo.value;
    const servicio = e.target.empresaServicio.value;
    const detalles = e.target.empresaDetalles.value;

    const mensaje = `Hola VectorLab, soy ${representante} de la empresa *${nombre}*.\n\nMe interesa cotizar el servicio de *${servicio}*.\nMi correo es: ${correo}\n\nDetalles del proyecto:\n${detalles}`;
    sendWhatsApp('522215714508', mensaje);
    showSuccessAlert('var(--vl-neon-blue)');
    e.target.reset();
  };

  const handleStartupSubmit = (e) => {
    e.preventDefault();
    const nombre = e.target.startupNombre.value;
    const representante = e.target.startupRepresentante.value;
    const correo = e.target.startupCorreo.value;
    const detalles = e.target.startupDetalles.value;

    const mensaje = `Hola VectorLab, soy ${representante} y tengo una Startup llamada *${nombre}*.\n\nMi correo es: ${correo}\n\nDetalles de lo que quiero construir:\n${detalles}`;
    sendWhatsApp('522215714508', mensaje);
    showSuccessAlert('var(--vl-neon-orange)');
    e.target.reset();
  };

  return (
    <section id="contacto" className="py-5 position-relative">
      <div className="ambient-glow glow-orange" style={{ bottom: 0, left: '-10%', width: '40vw', height: '40vw' }}></div>
      <div className="container py-5 position-relative z-1">
        <div className="row gy-5">
          <div className="col-lg-5 col-xl-6 pe-lg-5">
            <h2 className="display-5 font-heading mb-4 text-white">
              ¿Empresa o <br />
              <span className="transition-color" style={{ color: activeTab === 'empresa' ? 'var(--vl-neon-blue)' : 'var(--vl-neon-orange)', textShadow: `0 0 10px ${activeTab === 'empresa' ? 'rgba(0,229,255,0.4)' : 'rgba(58,134,255,0.4)'}` }}>Startup</span>?<br />
              Hagamos equipo.
            </h2>
            <p className="text-secondary-vl fs-6 mb-5" style={{ maxWidth: '380px' }}>
              Cuéntanos qué quieres diseñar o construir. Respondemos en menos de 24 horas hábiles.
            </p>
            <div className="d-flex flex-column gap-3">
              <a href="mailto:f0180003@gmail.com" className="d-flex align-items-center gap-3 font-heading fw-bold text-decoration-none text-secondary-vl">
                <span className="d-flex align-items-center justify-content-center rounded-3 bg-dark border border-secondary" style={{ width: '42px', height: '42px', color: 'var(--vl-neon-blue)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                f0180003@gmail.com
              </a>
              <a href="https://wa.me/522215714508" target="_blank" rel="noreferrer" className="d-flex align-items-center gap-3 font-heading fw-bold text-decoration-none text-secondary-vl">
                <span className="d-flex align-items-center justify-content-center rounded-3 bg-dark border border-secondary" style={{ width: '42px', height: '42px', color: 'var(--vl-neon-orange)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </span>
                2215 714 508
              </a>
            </div>
          </div>

          <div className="col-lg-7 col-xl-6">
            <div className="card-glass p-3 p-md-4">
              
              <div className="d-flex position-relative mb-4 p-1 rounded-3" style={{ background: 'var(--vl-bg)' }}>
                <div className="tab-slider" style={{ transform: activeTab === 'empresa' ? 'translateX(0)' : 'translateX(100%)', background: activeTab === 'empresa' ? 'var(--vl-neon-blue)' : 'var(--vl-neon-orange)' }}></div>
                <button className={`tab-btn ${activeTab === 'empresa' ? 'active' : ''}`} onClick={() => setActiveTab('empresa')}>Empresas</button>
                <button className={`tab-btn ${activeTab === 'startup' ? 'active' : ''}`} onClick={() => setActiveTab('startup')}>Startups</button>
              </div>

              {activeTab === 'empresa' && (
                <form id="formEmpresa" className="form-pane active" onSubmit={handleEmpresaSubmit}>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <label className="vl-label">Empresa</label>
                      <input type="text" name="empresaNombre" className="vl-input" placeholder="Nombre de tu empresa" required />
                    </div>
                    <div className="col-sm-6">
                      <label className="vl-label">Tu Nombre</label>
                      <input type="text" name="empresaRepresentante" className="vl-input" placeholder="Nombre completo" required />
                    </div>
                    <div className="col-12">
                      <label className="vl-label">Correo Corporativo</label>
                      <input type="email" name="empresaCorreo" className="vl-input" placeholder="correo@empresa.com" required />
                    </div>
                    <div className="col-12">
                      <label className="vl-label">Servicio Requerido</label>
                      <select name="empresaServicio" className="vl-input" required>
                        <option value="">Selecciona una opción</option>
                        <option value="Diseño Web / Landing Page">Diseño Web / Landing Page</option>
                        <option value="Identidad Corporativa / Branding">Identidad Corporativa / Branding</option>
                        <option value="Generación de Recursos con IA">Generación de Recursos con IA</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <textarea name="empresaDetalles" className="vl-input" rows="3" placeholder="Cuéntanos brevemente qué necesitas..."></textarea>
                    </div>
                  </div>
                  <button type="submit" className="btn-neon-blue w-100 mt-3">
                    Solicitar Cotización
                  </button>
                </form>
              )}

              {activeTab === 'startup' && (
                <form id="formStartup" className="form-pane active" onSubmit={handleStartupSubmit}>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <label className="vl-label">Nombre del Proyecto</label>
                      <input type="text" name="startupNombre" className="vl-input focus-orange" placeholder="Nombre de la Startup" required />
                    </div>
                    <div className="col-sm-6">
                      <label className="vl-label">Representante</label>
                      <input type="text" name="startupRepresentante" className="vl-input focus-orange" placeholder="Tu nombre" required />
                    </div>
                    <div className="col-12">
                      <label className="vl-label">Correo</label>
                      <input type="email" name="startupCorreo" className="vl-input focus-orange" placeholder="hola@startup.com" required />
                    </div>
                    <div className="col-12">
                      <textarea name="startupDetalles" className="vl-input focus-orange" rows="3" placeholder="Describe el alcance de tu proyecto (Ej. UX/UI, Logo, Maquetación)"></textarea>
                    </div>
                  </div>
                  <button type="submit" className="btn-neon-orange w-100 mt-3">
                    Hablemos del Proyecto
                  </button>
                </form>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

## 8. `src/components/Footer.jsx`
```jsx
export default function Footer() {
  return (
    <footer className="py-5" style={{ background: '#050508', borderTop: '1px solid var(--vl-border)' }}>
      <div className="container">
        <div className="row gy-4 mb-4">
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img src="/img/lobo.png" alt="VectorLab Icon" className="vector-logo-footer" />
              <img src="/img/vectorlabletras.png" alt="VectorLab" style={{ height: '24px', objectFit: 'contain' }} />
            </div>
            <p className="text-secondary-vl" style={{ fontSize: '14px' }}>
              Agencia de diseño gráfico y desarrollo web. Combinamos el código y las mejores herramientas creativas (Corel, Adobe, IA) para destacar tu marca.
            </p>
          </div>
          <div className="col-lg-2 offset-lg-2">
            <h6 className="text-white font-heading text-uppercase mb-3">Agencia</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 text-secondary-vl">
              <li><a href="#servicios" className="text-decoration-none text-secondary-vl">Servicios</a></li>
              <li><a href="#portafolio" className="text-decoration-none text-secondary-vl">Portafolio</a></li>
            </ul>
          </div>
          <div className="col-lg-2">
            <h6 className="text-white font-heading text-uppercase mb-3">Soporte</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 text-secondary-vl">
              <li><a href="#contacto" className="text-decoration-none text-secondary-vl">Contacto</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center pt-4 border-top border-secondary text-secondary-vl" style={{ fontSize: '13px', borderColor: 'rgba(255,255,255,0.05) !important' }}>
          &copy; 2026 VectorLab Design Agency. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
```

**Nota**: Recuerda que también es importante copiar las carpetas `public/img` (con los logos e imágenes mockups), y tus estilos personalizados en `src/index.css` si quieres el proyecto exactamente igual.
