# Documentación Oficial de VectorLab (Agencia Digital)

¡Bienvenido a la documentación técnica de **VectorLab**! Este documento está diseñado para entender a fondo la estructura del código y facilitar su modificación o personalización. Este proyecto ha sido construido pensando en el rendimiento, la estética moderna y la facilidad de mantenimiento.

---

## 🛠 1. Stack Tecnológico (100% Nativo)

**¡Importante!** Este proyecto **NO utiliza React**, Angular ni ningún framework de JavaScript pesado. Está construido íntegramente con lenguajes web nativos (puros) para garantizar una carga ultrarrápida y cero dependencias de compilación:

*   **HTML5 Semántico**: Estructura limpia y accesible.
*   **CSS3 Puro (Vanilla CSS)**: Se utilizan Variables Globales (`:root`) para manejar el tema de color, Flexbox y CSS Grid para una maquetación 100% responsiva (se adapta a cualquier dispositivo celular o computadora).
*   **JavaScript (Vanilla JS)**: Lógica interactiva limpia y moderna (ES6+). Todo el control de animaciones, desplazamiento suave y formularios está escrito en JavaScript puro, sin jQuery ni librerías invasivas.
*   **Estilo UI**: Glassmorphism (efecto de vidrio esmerilado) y Dark/Neon Theme.
*   **Recursos Locales**: Absolutamente todas las **tipografías** (Inter y Outfit) y las **imágenes** de fondo se encuentran alojadas localmente en la carpeta del proyecto. Esto asegura que la página siga funcionando incluso si fallan servidores de terceros.

> **💡 Nota sobre la venta y modificación del código:**  
> Todo el código fuente (HTML, CSS y JS) ha sido **hiper-comentado** línea por línea y bloque por bloque. Si deseas modificar un color, mover una caja, o cambiar una animación, solo necesitas leer los comentarios incluidos en los archivos para saber exactamente dónde "atacar".

---

## 📂 2. Arquitectura de Archivos

La estructura del proyecto es plana y fácil de navegar:

```text
/
├── index.html           # Estructura principal y contenido de toda la página (One-Page).
├── css/
│   ├── global.css       # Variables globales, tipografía, estilo general y media queries (móviles).
│   ├── components.css   # Estilos específicos de tarjetas, navbar, botones y animaciones 3D.
│   └── fonts/           # Fuentes web (Inter y Outfit) alojadas localmente.
├── js/
│   └── main.js          # Lógica interactiva (Scroll, alertas, animación Matrix, formulario).
└── img/                 # Directorio de recursos gráficos e imágenes locales.
```

---

## 🧩 3. Componentes y Clases Principales (CSS)

El código CSS está dividido en bloques comentados. A continuación, las clases principales que debes conocer para editar el diseño:

### Globales (`global.css`)
*   **:root**: Modifica los colores HEX aquí para cambiar el tema de toda la página automáticamente.
*   **.bg-glass / .card-glass**: Genera el fondo translúcido tipo vidrio. Puedes editar `backdrop-filter: blur(...)` para hacerlo más o menos borroso.
*   **.btn-neon-blue / .btn-neon-orange**: Controlan los botones que brillan.
*   **.bento-grid / .bento-item**: Sistema de cuadrícula para las tarjetas de servicios. Ajusta `grid-template-columns` para cambiar la distribución.

### Componentes Específicos (`components.css`)
*   **.hero-section**: Estilos del encabezado principal de la página.
*   **.code-window-wrapper**: Crea el efecto tridimensional de las "pantallitas" flotantes en la sección principal usando `perspective: 1200px`.
*   **.portfolio-overlay**: Capa negra semitransparente que aparece al pasar el ratón por encima de las imágenes del portafolio.

---

## ⚡ 4. Lógica Interactiva (`main.js`)

El archivo JavaScript controla 5 funciones principales, cada una claramente comentada en el código:

1.  **Animación Matrix (Fondo Canvas)**: Dibuja letras cayendo constantemente en el `<canvas id="code-bg">`. Puedes cambiar las palabras o letras en el arreglo `codeSnippets`.
2.  **Smooth Scrolling**: Hace que el menú de navegación baje suavemente hacia las secciones en lugar de saltar de golpe.
3.  **SweetAlert2 (Pop-ups)**: Al dar clic en una tarjeta de servicio (`.bento-btn`), detona una ventana emergente estética en lugar de llevar a otra página.
4.  **Lógica del Formulario de Contacto**: Intercambia entre "Empresa" y "Personal" mostrando u ocultando los campos respectivos.
5.  **Botón Móvil "Cotiza tu proyecto"**: Controla la visualización del formulario inferior en pantallas de celular.

---

## 🔒 5. Sugerencias para Protección de Código (Monetización)

Si deseas vender o licenciar este código sin que el cliente final (o terceros) pueda robarlo, copiarlo o modificarlo fácilmente, se recomienda realizar un proceso de **Ofuscación y Minificación** antes de subirlo al servidor de producción:

1.  **Eliminar los comentarios**: Los comentarios actuales son para el desarrollador. Se deben borrar en la versión pública.
2.  **Ofuscar JavaScript**: Utiliza herramientas que transformen el `main.js` en código ilegible (ej. convertir `function animate()` en símbolos alfanuméricos comprimidos).
3.  **Minificar HTML/CSS**: Comprimir todo el archivo en una sola línea sin espacios.
4.  **Bloqueo de Interfaz**: Agregar pequeños scripts en producción que deshabiliten el Clic Derecho (menú contextual) y bloqueen teclas como `F12` (herramientas de desarrollador) o `Ctrl+U` (ver código fuente).

*Esta documentación garantiza que cualquier desarrollador pueda tomar este proyecto y extenderlo o venderlo rápidamente.*
