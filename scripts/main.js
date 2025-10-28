document.addEventListener('DOMContentLoaded', () => {

    // --- DATOS DE EJEMPLO (MOCK) ---
    const blogPosts = [
        {
            title: "Introducción a los Componentes Web",
            date: "2025-10-20",
            excerpt: "Explorando cómo los componentes web nativos pueden revolucionar el desarrollo frontend.",
            tags: ["javascript", "frontend"]
        },
        {
            title: "Guía de Estilos CSS Modernos",
            date: "2025-10-12",
            excerpt: "Un vistazo a Flexbox, Grid y las variables CSS para crear layouts responsivos y mantenibles.",
            tags: ["css", "frontend"]
        },
        {
            title: "Accesibilidad Web: Principios Básicos",
            date: "2025-10-05",
            excerpt: "Asegurando que tus sitios web sean usables por la mayor cantidad de personas posible.",
            tags: ["accesibilidad"] /n        },
        {
            title: "Estado de JavaScript en 2025",
            date: "2025-09-28",
            excerpt: "Nuevas características del lenguaje, frameworks populares y tendencias del ecosistema.",
            tags: ["javascript", "tendencias"]
        }
    ];

    const postsList = document.querySelector('.posts-list');
    const filtersContainer = document.getElementById('blog-filters');

    // --- RENDERIZAR POSTS ---
    function renderPosts(postsToRender) {
        postsList.innerHTML = '';
        if (postsToRender.length === 0) {
            postsList.innerHTML = '<p>No hay posts que coincidan con el filtro.</p>';
            return;
        }

        postsToRender.forEach(post => {
            const postElement = document.createElement('article');
            postElement.className = 'post-card';
            postElement.innerHTML = `
                <h3>${post.title}</h3>
                <p><time datetime="${post.date}">${new Date(post.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</time></p>
                <p>${post.excerpt}</p>
                <div class="tags">
                    ${post.tags.map(tag => `<span>#${tag}</span>`).join(' ')}
                </div>
            `;
            postsList.appendChild(postElement);
        });
    }

    // --- FILTROS ---
    function setupFilters() {
        const allTags = [...new Set(blogPosts.flatMap(post => post.tags))];
        
        filtersContainer.innerHTML = '<button class="active" data-tag="all">Todos</button>';
        
        allTags.forEach(tag => {
            const button = document.createElement('button');
            button.textContent = tag;
            button.dataset.tag = tag;
            filtersContainer.appendChild(button);
        });

        filtersContainer.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') {
                document.querySelector('#blog-filters button.active').classList.remove('active');
                e.target.classList.add('active');

                const selectedTag = e.target.dataset.tag;
                const filteredPosts = selectedTag === 'all' 
                    ? blogPosts 
                    : blogPosts.filter(post => post.tags.includes(selectedTag));
                renderPosts(filteredPosts);
            }
        });
    }

    // --- MENÚ HAMBURGUESA Y ACCESIBILIDAD ---
    const hamburgerBtn = document.querySelector('.hamburger');
    const navMenu = document.querySelector('header nav');
    const focusableElementsString = 'a[href], button:not([disabled])';
    let focusableElements;

    function toggleMenu() {
        const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
        hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
        hamburgerBtn.classList.toggle('is-active');
        navMenu.classList.toggle('is-active');
        document.body.style.overflow = navMenu.classList.contains('is-active') ? 'hidden' : '';

        if (navMenu.classList.contains('is-active')) {
            navMenu.addEventListener('keydown', trapFocus);
            const focusable = navMenu.querySelectorAll(focusableElementsString);
            focusableElements = Array.from(focusable);
            focusableElements[0].focus();
        } else {
            navMenu.removeEventListener('keydown', trapFocus);
        }
    }

    function trapFocus(e) {
        if (e.key === 'Tab') {
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey) { // Shift + Tab
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else { // Tab
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
        if (e.key === 'Escape') {
            toggleMenu();
        }
    }

    hamburgerBtn.addEventListener('click', toggleMenu);

    // --- INICIALIZACIÓN ---
    renderPosts(blogPosts);
    setupFilters();
});
