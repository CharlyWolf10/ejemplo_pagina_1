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
