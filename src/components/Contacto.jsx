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
