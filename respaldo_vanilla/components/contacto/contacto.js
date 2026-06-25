export function initContacto() {
  const btnEmpresa = document.getElementById('btnEmpresa');
  const btnStartup = document.getElementById('btnStartup');
  const formEmpresa = document.getElementById('formEmpresa');
  const formStartup = document.getElementById('formStartup');
  const tabSlider = document.getElementById('tabSlider');
  const titleColorWord = document.getElementById('titleColorWord');

  if (!btnEmpresa) return;

  btnEmpresa.addEventListener('click', () => {
    btnEmpresa.classList.add('active'); btnStartup.classList.remove('active');
    formEmpresa.classList.add('active'); formStartup.classList.remove('active');
    tabSlider.style.transform = 'translateX(0)';
    tabSlider.style.background = 'var(--vl-neon-blue)';
    tabSlider.style.boxShadow = '0 0 15px rgba(0,229,255,0.4)';
    titleColorWord.style.color = 'var(--vl-neon-blue)';
    titleColorWord.style.textShadow = '0 0 10px rgba(0,229,255,0.4)';
    titleColorWord.textContent = 'Startup';
  });

  btnStartup.addEventListener('click', () => {
    btnStartup.classList.add('active'); btnEmpresa.classList.remove('active');
    formStartup.classList.add('active'); formEmpresa.classList.remove('active');
    tabSlider.style.transform = 'translateX(100%)';
    tabSlider.style.background = 'var(--vl-neon-orange)';
    tabSlider.style.boxShadow = '0 0 15px rgba(255,98,0,0.4)';
    titleColorWord.style.color = 'var(--vl-neon-orange)';
    titleColorWord.style.textShadow = '0 0 10px rgba(255,98,0,0.4)';
    titleColorWord.textContent = 'Freelancer';
  });

  const sendWhatsApp = (telefono, mensaje) => {
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  formEmpresa.addEventListener('submit', (e) => {
    e.preventDefault();
    const empresa = document.getElementById('empresaNombre').value;
    const nombre = document.getElementById('empresaRepresentante').value;
    const correo = document.getElementById('empresaCorreo').value;
    const servicio = document.getElementById('empresaServicio').value;
    const detalles = document.getElementById('empresaDetalles').value;

    const mensaje = `Hola, soy ${nombre} de la empresa "${empresa}".\n\nMi correo es: ${correo}\nEstoy interesado en: ${servicio}\n\nDetalles del proyecto:\n${detalles}`;
    
    sendWhatsApp('522215714508', mensaje);

    Swal.fire({
      icon: 'success',
      title: '<span style="color:var(--vl-neon-blue); text-shadow: 0 0 10px var(--vl-neon-blue)88;">¡Mensaje preparado!</span>',
      text: 'Se abrirá WhatsApp para enviar tu información de forma segura.',
      confirmButtonColor: 'var(--vl-neon-blue)',
      background: 'var(--vl-bg-card)',
      color: 'var(--vl-text)',
      customClass: { popup: 'card-glass' }
    });
    e.target.reset();
  });

  formStartup.addEventListener('submit', (e) => {
    e.preventDefault();
    const startup = document.getElementById('startupNombre').value;
    const nombre = document.getElementById('startupRepresentante').value;
    const correo = document.getElementById('startupCorreo').value;
    const detalles = document.getElementById('startupDetalles').value;

    const mensaje = `Hola, soy ${nombre} de la startup/proyecto "${startup}".\n\nMi correo es: ${correo}\n\nDetalles del proyecto:\n${detalles}`;
    
    sendWhatsApp('522215714508', mensaje);

    Swal.fire({
      icon: 'success',
      title: '<span style="color:var(--vl-neon-orange); text-shadow: 0 0 10px var(--vl-neon-orange)88;">¡Mensaje preparado!</span>',
      text: 'Se abrirá WhatsApp para enviar tu información de forma segura.',
      confirmButtonColor: 'var(--vl-neon-orange)',
      background: 'var(--vl-bg-card)',
      color: 'var(--vl-text)',
      customClass: { popup: 'card-glass' }
    });
    e.target.reset();
  });
}
