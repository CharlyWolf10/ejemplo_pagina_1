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
