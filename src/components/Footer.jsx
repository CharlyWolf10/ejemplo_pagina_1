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
