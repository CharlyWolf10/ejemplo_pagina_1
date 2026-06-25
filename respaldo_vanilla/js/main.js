import { initContacto } from '../components/contacto/contacto.js';

async function loadComponent(id, url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Error loading ${url}`);
    const html = await response.text();
    document.getElementById(id).innerHTML = html;
  } catch (error) {
    console.error(error);
  }
}

function initCodeBackground() {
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
    requestAnimationFrame(animate);
  }
  animate();
}

document.addEventListener('DOMContentLoaded', async () => {
  initCodeBackground();
  
  const v = new Date().getTime(); // Anti-cache para desarrollo
  await Promise.all([
    loadComponent('navbar-container', `components/navbar/navbar.html?v=${v}`),
    loadComponent('hero-container', `components/hero/hero.html?v=${v}`),
    loadComponent('servicios-container', `components/servicios/servicios.html?v=${v}`),
    loadComponent('portafolio-container', `components/portafolio/portafolio.html?v=${v}`),
    loadComponent('contacto-container', `components/contacto/contacto.html?v=${v}`),
    loadComponent('footer-container', `components/footer/footer.html?v=${v}`)
  ]);

  // Initialize specific scripts that need to bind to the newly injected HTML
  initContacto();
});
