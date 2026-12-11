document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.page-section');
    const btnExplore = document.querySelector('.btn-primary');

    // Función principal para cambiar de pestaña
    function navigateTo(targetId) {
        // 1. Ocultar todas las secciones
        sections.forEach(sec => sec.classList.remove('active'));
        
        // 2. Quitar el resaltado (active) de todos los botones
        navLinks.forEach(link => link.classList.remove('active'));

        // 3. Mostrar la sección seleccionada
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // 4. Resaltar el botón correspondiente
        const targetLink = document.querySelector(`.nav-links a[href="${targetId}"]`);
        if (targetLink) {
            targetLink.classList.add('active');
        }

        // 5. Subir al principio de la página
        window.scrollTo(0, 0);
    }

    // Escuchar los clics en el menú de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Evita el salto brusco
            const targetId = link.getAttribute('href');
            // Cambiamos la URL sin recargar (para que funcione el botón Atrás)
            history.pushState(null, null, targetId);
            navigateTo(targetId);
        });
    });

    // Escuchar el clic del botón "Explorar el proyecto"
    if (btnExplore) {
        btnExplore.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btnExplore.getAttribute('href');
            history.pushState(null, null, targetId);
            navigateTo(targetId);
        });
    }

    // Función para cargar la pestaña correcta si el usuario recarga o comparte el enlace
    function loadInitialTab() {
        const hash = window.location.hash;
        // Si hay un hash en la URL y la sección existe, vamos ahí
        if (hash && document.querySelector(hash)) {
            navigateTo(hash);
        } else {
            // Si no hay hash, cargamos "Inicio" por defecto
            navigateTo('#inicio');
        }
    }

    // Cargar pestaña inicial al abrir la página
    loadInitialTab();

    // Escuchar el botón "Atrás" / "Adelante" del navegador
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash;
        if (hash) {
            navigateTo(hash);
        } else {
            navigateTo('#inicio');
        }
    });
});