# Documentación del Proyecto: VectorLab (Agencia Digital & IA)

Este documento detalla las especificaciones técnicas, estructura y funcionalidades del proyecto de Landing Page "VectorLab", diseñado para la captación de clientes de una agencia digital moderna.

## 1. Visión General
**VectorLab** es una landing page *One-Page* (de una sola página) enfocada en la conversión y presentación de servicios tecnológicos, diseño web e Inteligencia Artificial. Está construida para ofrecer una experiencia inmersiva, moderna y 100% responsiva, priorizando el rendimiento y el diseño UI/UX estilo "Glassmorphism" y temática "Neón/Dark Mode".

## 2. Tecnologías Utilizadas
* **Estructura Semántica:** HTML5.
* **Estilos y Maquetación:** CSS3 puro con variables nativas (Custom Properties). Incluye Flexbox y CSS Grid para la distribución de componentes.
* **Lógica e Interactividad:** JavaScript Vanilla (ES6+).
* **Alertas y Notificaciones:** SweetAlert2 (Librería externa ligera para modales estéticos).
* **Fuentes:** Google Fonts (Inter y Outfit).
* **Iconografía:** SVGs en línea (optimizados para no requerir carga externa y mejorar el rendimiento).

## 3. Arquitectura de Archivos
El proyecto mantiene una estructura limpia, ideal para despliegues estáticos rápidos o integración futura en frameworks.

```text
/
├── index.html           # Estructura principal y contenido
├── css/
│   ├── global.css       # Variables globales, tipografía, utilidades y responsividad móvil
│   └── components.css   # Estilos específicos de tarjetas, navbar, botones y animaciones
├── js/
│   └── main.js          # Lógica interactiva (Scroll, modals, animación Canvas, formulario WhatsApp)
└── img/                 # Directorio de recursos gráficos optimizados
```

## 4. Componentes Principales

### 4.1 Barra de Navegación (Navbar)
* Fija en la parte superior (`fixed-top`) con efecto de difuminado (*blur*) al hacer scroll.
* Menú tipo "hamburguesa" completamente adaptado para dispositivos móviles.
* Enlaces con desplazamiento suave (Smooth Scroll) anclados a cada sección.

### 4.2 Hero Section (Inicio)
* **Diseño:** Dos columnas. A la izquierda, un *copy* persuasivo y botones de llamada a la acción (CTA). A la derecha, una ventana de código interactiva (simulación de un IDE de programación).
* **Efectos:** Luces ambientales flotantes en el fondo mediante `divs` con filtros `blur`.
* **Animación de Código:** Un canvas en el fondo impulsado por JavaScript que genera un efecto de caída de símbolos de programación (*Matrix-style* pero moderno).

### 4.3 Soluciones de Alto Nivel
* Distribuido usando *CSS Grid*.
* Tarjetas interactivas con estilo *Glassmorphism* (fondo semitransparente oscuro y bordes brillantes).
* En versión móvil, se transforman en elementos deslizables horizontalmente (Scroll Snap) y ocultan textos largos para funcionar como botones expandibles.

### 4.4 Portafolio / Nuestros Servicios (Bento Grid)
* Utiliza el moderno patrón de diseño **Bento Grid** (Mosaico asimétrico).
* Las tarjetas tienen imágenes de fondo que se escalan con animaciones CSS al pasar el cursor (`:hover`).
* En versión móvil, implementa una navegación de carrusel nativo horizontal con el indicador animado "👉 Desliza para ver más".

### 4.5 Formulario de Contacto (Integración WhatsApp)
* **Arquitectura Serverless (Sin Servidor):** El formulario no requiere una base de datos ni un backend (PHP/Node) para funcionar. Utiliza la API nativa y gratuita de WhatsApp.
* **Flujo Móvil Dinámico:** En celulares, el formulario convencional se oculta y es reemplazado por un **Botón de Acción Flotante (FAB)** en la esquina inferior. Al pulsarlo, el formulario emerge sobre el contenido sin recargar la página.
* **Procesamiento de Datos:** El archivo `main.js` captura los datos de los inputs, los formatea inteligentemente en un mensaje estructurado y redirige al usuario a un chat de WhatsApp con la agencia, listo para enviar.
* **Retroalimentación:** Utiliza `SweetAlert2` para mostrar un modal estético confirmando la acción al usuario.

## 5. Especificaciones de Responsividad (Mobile First adaptado)
* **Puntos de quiebre (Breakpoints):**
  * `< 768px (Teléfonos):` Conversión a carruseles horizontales, simplificación de tarjetas a estilo "botón", aparición del Botón Flotante de Contacto.
  * `768px - 992px (Tablets):` Ajuste de grillas a 2 columnas.
  * `> 992px (Desktop):` Disposición completa en formato ancho, bento grid de 3+ columnas y efectos `:hover` activados.

## 6. Rendimiento y SEO
* **Cero dependencias pesadas:** Al no usar jQuery ni frameworks grandes (como Bootstrap pesado o React), la carga de la página es casi instantánea, favoreciendo el posicionamiento en buscadores (SEO).
* **Accesibilidad Básica:** Etiquetas semánticas correctas (`<section>`, `<nav>`, `<header>`, `<footer>`) y uso adecuado de contrastes en el modo oscuro.

---
**Documento generado para fines de entrega al cliente final o equipo de ventas.**
