"use strict";

/* 01. Preferencias: encapsular el acceso para no detener la página
   si el navegador no permite usar localStorage. */
function getPreference(key, fallback) {
    try { return localStorage.getItem(key) || fallback; }
    catch (error) { return fallback; }
}
function savePreference(key, value) {
    try { localStorage.setItem(key, value); }
    catch (error) { console.warn("No se pudo guardar:", key); }
}

/* 02. Seleccionar controles y tarjetas del DOM.
   El atributo defer en el HTML garantiza que ya existen. */
const root = document.documentElement;
const languageButtons = document.querySelectorAll(".language-btn");
const themeToggle = document.querySelector("#theme-toggle");
const filterButtons = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skills-grid > .skill-card");
const visibleCount = document.querySelector("#visible-count");
const totalCount = document.querySelector("#total-count");
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
const copyButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");
const email = "damarisrodriguezcontacto@gmail.com";
let copyTimer;
let copyState = "";

/* 03. Filtros: comparar data-filter con data-category.
   hidden oculta el artículo sin eliminarlo del DOM. */
function updateCounter() {
    visibleCount.textContent = [...skillCards].filter(card => !card.hidden).length;
    totalCount.textContent = skillCards.length;
}
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.filter;
        filterButtons.forEach(item => {
            const active = item === button;
            item.classList.toggle("active", active);
            item.setAttribute("aria-pressed", String(active));
        });
        skillCards.forEach(card => {
            card.hidden = category !== "all" && card.dataset.category !== category;
        });
        updateCounter();
    });
});

/* 04. Traducción global. Solo se traducen elementos con ambos datos.
   textContent evita interpretar la traducción como HTML. */
function changeLanguage(language) {
    const lang = language === "en" ? "en" : "es";
    root.lang = lang;
    document.querySelectorAll("[data-es][data-en]").forEach(element => {
        element.textContent = element.dataset[lang];
    });
    languageButtons.forEach(button => {
        const active = button.dataset.lang === lang;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });
    document.querySelector(".navbar").setAttribute("aria-label", lang === "en" ? "Main navigation" : "Navegación principal");
    document.querySelector(".language-switch").setAttribute("aria-label", lang === "en" ? "Language" : "Idioma");
    document.querySelector(".skills-filters").setAttribute("aria-label", lang === "en" ? "Filter skills" : "Filtrar habilidades");
    document.querySelector(".terminal").setAttribute("aria-label", lang === "en" ? "Decorative terminal" : "Terminal decorativa");
    savePreference("portfolio-language", lang);
    updateLabels();
    showCopyStatus();
}
languageButtons.forEach(button => {
    button.addEventListener("click", () => changeLanguage(button.dataset.lang));
});

/* 05. Temas. Los SVG del sol y luna son estáticos.
   JavaScript solo cambia la clase en html; CSS hace el resto. */
function changeTheme(theme) {
    const isLight = theme === "light";
    root.classList.toggle("light-mode", isLight);
    savePreference("portfolio-theme", isLight ? "light" : "dark");
    updateLabels();
}
themeToggle.addEventListener("click", () => {
    changeTheme(root.classList.contains("light-mode") ? "dark" : "light");
});

/* Nombres accesibles para los botones en ambos idiomas. */
function updateLabels() {
    const en = root.lang === "en";
    const light = root.classList.contains("light-mode");
    themeToggle.setAttribute("aria-label", en
        ? (light ? "Switch to dark mode" : "Switch to light mode")
        : (light ? "Cambiar a modo oscuro" : "Cambiar a modo claro"));
    const open = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-label", en
        ? (open ? "Close menu" : "Open menu")
        : (open ? "Cerrar menú" : "Abrir menú"));
    copyButton.setAttribute("aria-label", en ? "Copy email" : "Copiar correo");
}

/* 06. Navegación móvil */
function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    updateLabels();
}
menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
        setMenu(false);
        menuToggle.focus();
    }
});

/* 07. Copiar correo: mostrar éxito únicamente si la copia se realiza.
   Clipboard API funciona en HTTPS y localhost. En otro caso,
   mostramos una instrucción de copia manual. */
function showCopyStatus() {
    const en = root.lang === "en";
    copyStatus.textContent = copyState === "success"
        ? (en ? "Copied!" : "¡Copiado!")
        : copyState === "error"
            ? (en ? "Select the email and copy it manually." : "Seleccioná el correo y copialo manualmente.")
            : "";
    copyButton.classList.toggle("copied", copyState === "success");
}
copyButton.addEventListener("click", async () => {
    clearTimeout(copyTimer);
    try {
        await navigator.clipboard.writeText(email);
        copyState = "success";
    } catch (error) {
        copyState = "error";
    }
    showCopyStatus();
    if (copyState === "success") {
        copyTimer = setTimeout(() => {
            copyState = "";
            showCopyStatus();
        }, 2000);
    }
});

/* 08. Inicialización: restaurar preferencias y verificar cantidades. */
changeTheme(getPreference("portfolio-theme", "dark"));
changeLanguage(getPreference("portfolio-language", "es"));
updateCounter();
console.log("Portfolio iniciado. Filtros:", filterButtons.length, "Tarjetas:", skillCards.length);
