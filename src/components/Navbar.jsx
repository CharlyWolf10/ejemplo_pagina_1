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
