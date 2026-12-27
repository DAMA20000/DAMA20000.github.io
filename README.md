# Damaris Rodríguez — Portfolio
Portfolio estático bilingüe de programación y ciberseguridad defensiva. Reconstruido con HTML, CSS y JavaScript puro. No necesita instalar dependencias ni usar Python para funcionar.

## Abrir en Visual Studio Code
1. Extraer el ZIP.
2. Abrir la carpeta portfolio con File > Open Folder.
3. Abrir index.html y usar Live Server (Go Live), o ejecutar desde la terminal de la carpeta: `python -m http.server 8000`.
4. Si se utiliza Python, abrir http://localhost:8000. El botón de copiar necesita un contexto seguro (localhost o HTTPS).
5. No usar F5 en VS Code para abrir esta página.

## Archivos
- index.html: todas las secciones, traducciones data-es/data-en y SVG locales.
- style.css: colores, diseño, responsive y accesibilidad.
- script.js: filtros, idioma, tema, menú móvil, copiar correo y preferencias.
- assets/documents/: CV público; se eliminó el número de teléfono del PDF original para proteger la privacidad.

## Mantenimiento
- Los cuatro proyectos de Machine Learning se muestran como planificados (Phishing Email Detector, Linux Anomaly Detection, Network Intrusion Detection System y BlueShield AI): cambiar estado y reemplazar los indicadores pendientes por enlaces reales cuando estén disponibles.
- Las credenciales de Cisco, Fortinet, Linux y Python están pendientes de confirmar. Agregar el título exacto, fecha y enlace de verificación únicamente cuando corresponda.
- Los iconos son SVG integrados y no dependen de un CDN.
- Para traducir un texto, usar data-es y data-en en un elemento que contenga solo texto.
- El modo claro usa la clase light-mode en html. Las claves portfolio-theme y portfolio-language se guardan en localStorage.
- Usar Git para registrar los cambios. Los archivos están listos para alojarse en un sitio estático como GitHub Pages, pero aún no están publicados.

## Pruebas manuales
- Seleccionar los seis filtros (Todas debe mostrar cinco tarjetas).
- Alternar ES/EN y modo claro/oscuro; recargar y observar que se conservan.
- Comprobar menú móvil, enlaces internos, correo, descarga del CV y copiar correo.
- Verificar que no haya desplazamiento horizontal ni errores en la consola.

## Agregar enlaces de proyectos
En `index.html`, buscar el ID del proyecto (phishing-detector, linux-anomaly, network-ids o blueshield-ai). Dentro de `project-links`, sustituir el elemento exterior `span class="pending"` por un enlace `a class="button" href="URL_REAL" target="_blank" rel="noopener noreferrer"` y cambiar el cierre a `</a>`. Actualizar el texto y sus traducciones cuando la demo o el repositorio estén disponibles. Hasta entonces se muestran como pendientes. Los niveles, tecnologías y plazos corresponden al plan de desarrollo, no a certificaciones o proyectos terminados.
