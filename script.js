document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.page-section');
    const btnExplore = document.getElementById('btnExplorar') || document.querySelector('.btn-primary');
    const btnVolverInicio = document.getElementById('btnVolverInicio'); // Nuevo botón
    const body = document.body;

    // Función para mostrar u ocultar la barra
    function actualizarEstadoPortada(esPortada) {
        if (esPortada) {
            body.classList.add('portada-activa');
        } else {
            body.classList.remove('portada-activa');
        }
    }

    // Función principal para cambiar de pestaña
    function navigateTo(targetId) {
        sections.forEach(sec => sec.classList.remove('active'));
        navLinks.forEach(link => link.classList.remove('active'));

        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        if (targetId !== '#inicio') {
            const targetLink = document.querySelector(`.nav-links a[href="${targetId}"]`);
            if (targetLink) {
                targetLink.classList.add('active');
            }
        }

        // Si es inicio, activamos modo portada (oculta barra). Si no, mostramos barra.
        if (targetId === '#inicio') {
            actualizarEstadoPortada(true);
        } else {
            actualizarEstadoPortada(false);
        }

        window.scrollTo(0, 0);
    }

    // Escuchar los clics en el menú de navegación superior
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            history.pushState(null, null, targetId);
            navigateTo(targetId);
        });
    });

    // Escuchar el clic del botón azul "Explorar el proyecto"
    if (btnExplore) {
        btnExplore.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btnExplore.getAttribute('href');
            history.pushState(null, null, targetId);
            navigateTo(targetId);
        });
    }

    // Escuchar el clic del botón amarillo "Volver al inicio"
    if (btnVolverInicio) {
        btnVolverInicio.addEventListener('click', (e) => {
            e.preventDefault();
            history.pushState(null, null, '#inicio');
            navigateTo('#inicio'); // Esto activará el modo portada automáticamente
        });
    }

    // Cargar la pestaña correcta al abrir o recargar la página
    function loadInitialTab() {
        const hash = window.location.hash;
        if (hash && document.querySelector(hash)) {
            navigateTo(hash);
        } else {
            navigateTo('#inicio'); // Sin hash -> Portada limpia
        }
    }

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

    // Filtros por tipo de patrimonio en la sección de Fichas Técnicas
    const filterButtons = document.querySelectorAll('.filtro-btn');
    const fichaCards = document.querySelectorAll('.ficha-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            fichaCards.forEach(card => {
                const cat = card.getAttribute('data-categoria');
                if (filter === 'all' || cat === filter) {
                    card.classList.remove('hidden-by-filter');
                } else {
                    card.classList.add('hidden-by-filter');
                }
            });
        });
    });
});