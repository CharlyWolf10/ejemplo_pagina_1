// ==========================================
// VARIABLES GLOBALES PARA LA LLUVIA MATRIX
// Puedes cambiar las palabras que caen aquí:
// ==========================================
const codeSnippets = ['< />', '{ }', 'function()', '=>', '0101', 'const', 'let', 'import', 'npm run', 'Git', 'CSS', 'JS'];
const particles = [];

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. ANIMACIÓN DE FONDO MATRIX (CANVAS)
    // ==========================================
    // Toda esta sección se encarga de dibujar la lluvia de código
    // Busca el <canvas id="code-bg"> y dibuja en él.
    const canvas = document.getElementById('code-bg');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;

        // FUNCIÓN PARA REDIMENSIONAR EL CANVAS: Se asegura de que el fondo cubra siempre toda la pantalla al cambiar el tamaño de la ventana.
        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resize);
        resize();

        // BUCLE FOR: Crea 35 "partículas" (textos de Matrix) y les asigna posición, velocidad y tamaño al azar.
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

        // FUNCIÓN ANIMATE: Es el corazón de la animación Matrix. Se ejecuta 60 veces por segundo.
        function animate() {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = '#00e5ff';
            
            // RECORRER PARTÍCULAS: Toma cada palabra creada y la dibuja moviéndose hacia arriba.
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

    // ==========================================
    // 4. LÓGICA DE PESTAÑAS DEL FORMULARIO DE CONTACTO
    // ==========================================
    // Se encarga de intercambiar entre el formulario de Empresa y Personal.
    // ==========================================
    // 5. BOTÓN FLOTANTE MÓVIL (COTIZA TU PROYECTO)
    // ==========================================
    // En celulares, el formulario se oculta y aparece este botón flotante abajo.
    // Aquí se programa para que al dar clic, el formulario suba.
    const btnToggleForm = document.getElementById('btn-toggle-form');
    const mobileFormContainer = document.getElementById('mobile-form-container');

    if (btnToggleForm && mobileFormContainer) {
        // Toggle the form when clicking the button
        btnToggleForm.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileFormContainer.classList.toggle('d-none');
        });

        // Hide the form when clicking anywhere else outside of it
        document.addEventListener('click', (e) => {
            if (!mobileFormContainer.classList.contains('d-none') && !mobileFormContainer.classList.contains('d-md-block') && window.innerWidth < 768) {
                if (!mobileFormContainer.contains(e.target) && e.target !== btnToggleForm) {
                    mobileFormContainer.classList.add('d-none');
                }
            }
        });
        
        // Prevent clicks inside the form from closing it
        mobileFormContainer.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    function showSuccessAlert(titleColor) {
        // SWEETALERT2: Librería que crea la ventana emergente animada negra y neón.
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
    }

    function sendWhatsApp(telefono, mensaje) {
        const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
        window.open(url, '_blank');
    }

    const formEmpresa = document.getElementById('formEmpresa');
    if (formEmpresa) {
        formEmpresa.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const nombre = formData.get('empresaNombre');
            const representante = formData.get('empresaRepresentante');
            const correo = formData.get('empresaCorreo');
            const servicio = formData.get('empresaServicio');
            const detalles = formData.get('empresaDetalles');

            const mensaje = `Hola VectorLab, soy ${representante} de la empresa *${nombre}*.\n\nMe interesa cotizar el servicio de *${servicio}*.\nMi correo es: ${correo}\n\nDetalles del proyecto:\n${detalles}`;
            sendWhatsApp('522215714508', mensaje);
            showSuccessAlert('var(--vl-neon-blue)');
            e.target.reset();
        });
    }

    const formStartup = document.getElementById('formStartup');
    if (formStartup) {
        formStartup.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const nombre = formData.get('startupNombre');
            const representante = formData.get('startupRepresentante');
            const correo = formData.get('startupCorreo');
            const detalles = formData.get('startupDetalles');

            const mensaje = `Hola VectorLab, soy ${representante} y tengo una Startup llamada *${nombre}*.\n\nMi correo es: ${correo}\n\nDetalles de lo que quiero construir:\n${detalles}`;
            sendWhatsApp('522215714508', mensaje);
            showSuccessAlert('var(--vl-neon-orange)');
            e.target.reset();
        });
    }

    // ---- Servicios Cards Modals ----
    const handleCardClick = (title, text) => {
        // SWEETALERT2: Librería que crea la ventana emergente animada negra y neón.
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

    const cardWeb = document.querySelector('.card-service-web');
    if(cardWeb) {
        cardWeb.addEventListener('click', () => handleCardClick(
            'Diseño Web (Code)',
            'Creamos plataformas digitales robustas desde cero utilizando las tecnologías más modernas y código limpio (HTML5, CSS3, JavaScript, React). No usamos plantillas prefabricadas, lo que garantiza que tu sitio web será único, ultrarrápido y optimizado para los motores de búsqueda (SEO). Además, integramos herramientas de Inteligencia Artificial para optimizar el rendimiento y ofrecer interacciones más inteligentes. Ideal para Landing Pages de alta conversión, tiendas en línea (E-commerce) y aplicaciones web progresivas.'
        ));
    }
    const cardDesign = document.querySelector('.card-service-design');
    if(cardDesign) {
        cardDesign.addEventListener('click', () => handleCardClick(
            'Logotipos e Imagen Corporativa',
            'Construimos la personalidad gráfica de tu marca para que destaque visualmente en cualquier medio. Nuestro equipo creativo elabora logotipos memorables, paletas de colores exclusivas, tipografías personalizadas y manuales de identidad corporativa (Brandbook). Todo este proceso se realiza con software líder en la industria como Adobe Illustrator, Photoshop y Corel Draw, garantizando formatos escalables y listos tanto para impresión de alta calidad como para uso digital y redes sociales.'
        ));
    }
    const cardAi = document.querySelector('.card-service-ai');
    if(cardAi) {
        cardAi.addEventListener('click', () => handleCardClick(
            'Soluciones a Medida',
            'Entendemos que cada negocio es un mundo diferente con desafíos únicos. Por ello, ofrecemos consultoría tecnológica y desarrollo de software personalizado para resolver tus problemas específicos. Ya sea que necesites automatizar procesos internos, crear un sistema de reservas, un panel de administración (Dashboard) o integrar APIs de terceros, nosotros lo codificamos a tu medida. Todo bajo una arquitectura escalable que crecerá a la par de tu empresa.'
        ));
    }
    const bentoWeb = document.querySelector('.item-bento-web');
    if(bentoWeb) {
        bentoWeb.addEventListener('click', (e) => {
            e.preventDefault();
            handleCardClick(
                'Desarrollo de Páginas Web',
                `<ul style="padding-left: 20px; margin-bottom: 0;">
                    <li style="margin-bottom: 10px;">Diseñamos y maquetamos tu página web con tus colores institucionales.</li>
                    <li style="margin-bottom: 10px;">Integración de tu logotipo y elementos visuales clave.</li>
                    <li style="margin-bottom: 10px;">Desarrollo nativo (HTML, CSS y JS) para mayor velocidad.</li>
                    <li>Estructuras optimizadas para la conversión (Landing Pages).</li>
                </ul>`
            );
        });
    }

    const bentoDesign = document.querySelector('.item-bento-design');
    if(bentoDesign) {
        bentoDesign.addEventListener('click', (e) => {
            e.preventDefault();
            handleCardClick(
                'Diseño Institucional',
                `<ul style="padding-left: 20px; margin-bottom: 0;">
                    <li style="margin-bottom: 10px;">Creación y diseño de identidad institucional.</li>
                    <li style="margin-bottom: 10px;">Rediseño de logotipos existentes para darles una imagen moderna.</li>
                    <li style="margin-bottom: 10px;">Desarrollo de manuales de identidad visual.</li>
                    <li>Adaptación de tu marca para diferentes plataformas digitales e impresas.</li>
                </ul>`
            );
        });
    }

    const bentoPrint = document.querySelector('.item-bento-print');
    if(bentoPrint) {
        bentoPrint.addEventListener('click', (e) => {
            e.preventDefault();
            handleCardClick(
                'Diseño para Imprenta',
                `<ul style="padding-left: 20px; margin-bottom: 0;">
                    <li style="margin-bottom: 10px;">Diseño de material corporativo de alta calidad.</li>
                    <li style="margin-bottom: 10px;">Tarjetas de presentación profesionales.</li>
                    <li style="margin-bottom: 10px;">Elaboración de flyers y folletos publicitarios.</li>
                    <li>Formatos listos para imprenta con las especificaciones correctas.</li>
                </ul>`
            );
        });
    }

    const bentoMaintenance = document.querySelector('.item-bento-maintenance');
    if(bentoMaintenance) {
        bentoMaintenance.addEventListener('click', (e) => {
            e.preventDefault();
            handleCardClick(
                'Mantenimiento Web',
                `<ul style="padding-left: 20px; margin-bottom: 0;">
                    <li style="margin-bottom: 10px;">Asesoría continua para el crecimiento de tu proyecto web.</li>
                    <li style="margin-bottom: 10px;">Actualizaciones de seguridad y de contenido.</li>
                    <li style="margin-bottom: 10px;">Optimización de servidores para mantener la velocidad de carga.</li>
                    <li>Soporte técnico y resolución de problemas.</li>
                </ul>`
            );
        });
    }
});
