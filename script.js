/*==================== Profession Rotator ====================*/
const professionRotator = document.querySelector('#profession-rotator');
if (professionRotator) {
    const professions = professionRotator.getAttribute('data-professions').split('|');
    let currentProfession = 0;

    setInterval(() => {
        currentProfession = (currentProfession + 1) % professions.length;
        professionRotator.style.animation = 'none';
        setTimeout(() => {
            professionRotator.textContent = professions[currentProfession];
            professionRotator.style.animation = '';
        }, 10);
    }, 2500);
}

const aboutProfessionSwitcher = document.querySelector('#about-profession-switcher');
if (aboutProfessionSwitcher) {
    const professions = aboutProfessionSwitcher.getAttribute('data-professions').split('|');
    let currentProfession = professions.indexOf(aboutProfessionSwitcher.textContent.trim());

    aboutProfessionSwitcher.addEventListener('click', () => {
        currentProfession = (currentProfession + 1) % professions.length;
        aboutProfessionSwitcher.textContent = professions[currentProfession];
    });
}

/*==================== toggle icon navbar ====================*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let menuIconI = menuIcon ? menuIcon.querySelector('i') : null;

if (menuIcon && menuIconI && navbar) {
    menuIcon.onclick = () => {
        // Alternar entre fa-bars y fa-x
        menuIconI.classList.toggle('fa-bars');
        menuIconI.classList.toggle('fa-x');
        navbar.classList.toggle('active');
    };
}

/* ========== DROPDOWN MENU FUNCTIONALITY ==========
   Maneja el dropdown en desktop (hover) y mobile (clic)
========================================== */

const dropdownToggle = document.querySelector('.dropdown-toggle');
const navbarDropdown = document.querySelector('.navbar-dropdown');
const dropdownMenu = document.querySelector('.dropdown-menu');

// Manejar clic en el dropdown toggle (para mobile)
if (dropdownToggle) {
    dropdownToggle.addEventListener('click', (e) => {
        e.preventDefault();
        navbarDropdown.classList.toggle('active');
    });
}

// Cerrar dropdown al hacer clic en un elemento del menú
const dropdownItems = document.querySelectorAll('.dropdown-item');
dropdownItems.forEach(item => {
    item.addEventListener('click', () => {
        navbarDropdown.classList.remove('active');
    });
});

// Cerrar dropdown al hacer clic fuera
document.addEventListener('click', (e) => {
    if (navbarDropdown && !e.target.closest('.navbar-dropdown')) {
        navbarDropdown.classList.remove('active');
    }
});

/*==================== Portfolio Search ====================*/
const searchForm = document.querySelector('#portfolio-search-form');
const searchInput = document.querySelector('#portfolio-search-input');
const searchSuggestions = document.querySelector('#portfolio-search-suggestions');

// Normaliza el texto para comparar búsquedas sin importar mayúsculas o tildes.
const normalizeText = (text) => {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
};

// Relaciona grupos de palabras clave con su sección o página correspondiente.
const searchRoutes = [
    {
        keys: ['sobre mi', 'sobre mí', 'about', 'isabella moreno', 'laura isabella moreno'],
        target: '/sobre-mi.html'
    },
    {
        keys: ['experiencia', 'experiencias', 'experience', 'trayectoria', 'certificados', 'certificaciones', 'cursos'],
        target: '#experience'
    },
    {
        keys: ['portfolio', 'portafolio', 'proyectos', 'project', 'projects'],
        target: '#portfolio'
    },
    {
        keys: [
            'diseno de personajes',
            'diseno personajes',
            'personajes',
            'diseno',
            'dibujo',
            'character design',
            'character',
            'ilustracion',
            'illustration',
            'concept art',
            'personajes originales',
            'ilustraciones digitales',
            'disenos vectoriales'
        ],
        target: '/diseño-de-personajes.html'
    },
    {
        keys: ['desarrollo web', 'paginas responsivas', 'paginas web', 'web', 'frontend', 'front end', 'html', 'css', 'javascript', 'js'],
        target: '/desarrollo-web.html'
    },
    {
        keys: ['animacion', 'animation', 'animacion digital', 'animaciones 2d', 'motion', '2d animation'],
        target: '/animacion-digital.html'
    }
];

// Sugerencias temáticas: son consultas específicas y no repiten las opciones del menú principal.
const commonSearchTerms = [
    { label: 'Personajes originales', query: 'personajes originales' },
    { label: 'Ilustraciones digitales', query: 'ilustraciones digitales' },
    { label: 'Páginas responsivas', query: 'páginas responsivas' },
    { label: 'Animaciones 2D', query: 'animaciones 2D' },
    { label: 'Últimos proyectos', query: 'proyectos' },
    { label: 'Certificaciones', query: 'certificaciones' }
];

let selectedSuggestion = -1;

const navigateToQuery = (query) => {
    const normalizedQuery = normalizeText(query);
    const target = findSearchTarget(normalizedQuery);

    if (!target) return false;

    if (target.startsWith('#')) {
        const section = document.querySelector(target);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.location.href = `/index.html${target}`;
        }
    } else {
        window.location.href = target;
    }

    searchInput.value = '';
    return true;
};

const showSearchSuggestions = (query = '') => {
    if (!searchSuggestions) return;

    const normalizedQuery = normalizeText(query);
    const matches = commonSearchTerms
        .filter(item => {
            const searchable = normalizeText(`${item.label} ${item.query}`);
            return !normalizedQuery || searchable.includes(normalizedQuery);
        })
        .slice(0, 6);

    searchSuggestions.innerHTML = '';
    selectedSuggestion = -1;

    matches.forEach((item) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'search-suggestion';
        button.textContent = item.label;
        button.dataset.query = item.query;
        button.addEventListener('mousedown', (event) => event.preventDefault());
        button.addEventListener('click', () => navigateToQuery(item.query));
        searchSuggestions.appendChild(button);
    });

    searchSuggestions.classList.toggle('active', matches.length > 0);
    searchInput.setAttribute('aria-expanded', matches.length > 0 ? 'true' : 'false');
};

// Busca la mejor coincidencia entre el texto ingresado y las rutas configuradas.
const findSearchTarget = (query) => {
    for (const route of searchRoutes) {
        for (const key of route.keys) {
            if (query.includes(key) || key.includes(query)) {
                return route.target;
            }
        }
    }
    return null;
};

if (searchForm && searchInput) {
    showSearchSuggestions();

    searchInput.addEventListener('focus', () => showSearchSuggestions(searchInput.value));
    searchInput.addEventListener('input', () => showSearchSuggestions(searchInput.value));

    searchInput.addEventListener('keydown', (event) => {
        const suggestionButtons = Array.from(searchSuggestions.querySelectorAll('.search-suggestion'));
        if (!suggestionButtons.length) return;

        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            const direction = event.key === 'ArrowDown' ? 1 : -1;
            selectedSuggestion = (selectedSuggestion + direction + suggestionButtons.length) % suggestionButtons.length;
            suggestionButtons.forEach((button, index) => {
                button.classList.toggle('selected', index === selectedSuggestion);
            });
            suggestionButtons[selectedSuggestion].scrollIntoView({ block: 'nearest' });
        }

        if (event.key === 'Enter' && selectedSuggestion >= 0) {
            event.preventDefault();
            navigateToQuery(suggestionButtons[selectedSuggestion].dataset.query);
        }

        if (event.key === 'Escape') {
            searchSuggestions.classList.remove('active');
            searchInput.setAttribute('aria-expanded', 'false');
        }
    });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.navbar-search')) {
            searchSuggestions.classList.remove('active');
            searchInput.setAttribute('aria-expanded', 'false');
        }
    });

    // Al enviar la búsqueda, redirige a la sección interna o a la página temática.
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const query = normalizeText(searchInput.value);
        if (!query) return;

        if (!navigateToQuery(query)) {
            alert('No encontré resultados para esa búsqueda. Prueba con personajes, ilustración, páginas web, animación o proyectos.');
        }
    });
}

/*===============Scroll sections active Link===============*/
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a:not(.dropdown-item)');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window, scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                const activeLink = document.querySelector('header nav a[href*=' + id + ']');
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            });
        };
    });
    /*=============== Sticky navbar ===============*/
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);

    /*remove toggle icon and navbar when click navbar link (scroll)*/
    if (menuIconI) {
        menuIconI.classList.remove('fa-x');
        menuIconI.classList.add('fa-bars');
    }

    if (navbar) {
        navbar.classList.remove('active');
    }
};

/* ========== FUNCIONALIDAD DE LIGHTBOX PARA LA GALERÍA ==========
   Permite ver imágenes ampliadas y navegar entre ellas.
   - Clic en imagen abre el modal
   - Botones anterior/siguiente para navegar
   - Botón cerrar para salir del modal
========================================== */

// Variables para el lightbox
let currentImageIndex = 0;
let galleryImages = [];
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxImageViewport = document.querySelector('.lightbox-image-viewport');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxBackground = document.querySelector('.lightbox-background');
const lightboxZoomIn = document.querySelector('.lightbox-zoom-in');
const lightboxZoomOut = document.querySelector('.lightbox-zoom-out');
const lightboxZoomReset = document.querySelector('.lightbox-zoom-reset');
const lightboxZoomLevel = document.getElementById('lightbox-zoom-level');
let currentZoomStep = 0;
const maxZoomStep = 8;
let currentPanX = 0;
let currentPanY = 0;
let activeLightboxPan = null;
let suppressNextImageClick = false;

const getLightboxPanLimits = () => {
    if (!lightboxImage || !lightboxImageViewport) return { x: 0, y: 0 };

    const zoom = 1 + currentZoomStep * 0.25;
    return {
        x: Math.max(0, (lightboxImage.offsetWidth * zoom - lightboxImageViewport.clientWidth) / 2),
        y: Math.max(0, (lightboxImage.offsetHeight * zoom - lightboxImageViewport.clientHeight) / 2)
    };
};

const updateLightboxZoom = () => {
    const zoom = 1 + currentZoomStep * 0.25;

    if (lightboxImage) {
        const panLimits = getLightboxPanLimits();
        currentPanX = Math.max(-panLimits.x, Math.min(panLimits.x, currentPanX));
        currentPanY = Math.max(-panLimits.y, Math.min(panLimits.y, currentPanY));
        lightboxImage.style.transform = `translate(${currentPanX}px, ${currentPanY}px) scale(${zoom})`;
        lightboxImage.classList.toggle('is-zoomed', currentZoomStep > 0);
    }

    if (lightboxZoomLevel) {
        lightboxZoomLevel.textContent = `${Math.round(zoom * 100)}%`;
    }

    if (lightboxZoomOut) lightboxZoomOut.disabled = currentZoomStep === 0;
    if (lightboxZoomIn) lightboxZoomIn.disabled = currentZoomStep === maxZoomStep;
    if (lightboxZoomReset) lightboxZoomReset.disabled = currentZoomStep === 0;
};

const changeLightboxZoom = (step) => {
    currentZoomStep = Math.max(0, Math.min(maxZoomStep, currentZoomStep + step));
    updateLightboxZoom();
};

const startLightboxPan = (event) => {
    if (currentZoomStep === 0 || (event.pointerType === 'mouse' && event.button !== 0)) return;

    activeLightboxPan = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startPanX: currentPanX,
        startPanY: currentPanY,
        moved: false
    };
    lightboxImage.setPointerCapture(event.pointerId);
    lightboxImage.classList.add('is-dragging');
};

const moveLightboxPan = (event) => {
    if (!activeLightboxPan || event.pointerId !== activeLightboxPan.pointerId) return;

    const deltaX = event.clientX - activeLightboxPan.startX;
    const deltaY = event.clientY - activeLightboxPan.startY;
    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) activeLightboxPan.moved = true;
    if (!activeLightboxPan.moved) return;

    currentPanX = activeLightboxPan.startPanX + deltaX;
    currentPanY = activeLightboxPan.startPanY + deltaY;
    updateLightboxZoom();
};

const endLightboxPan = (event) => {
    if (!activeLightboxPan || event.pointerId !== activeLightboxPan.pointerId) return;

    suppressNextImageClick = event.type === 'pointerup' && activeLightboxPan.moved;
    lightboxImage.classList.remove('is-dragging');
    if (lightboxImage.hasPointerCapture(event.pointerId)) {
        lightboxImage.releasePointerCapture(event.pointerId);
    }
    activeLightboxPan = null;
};

// Obtener todas las imágenes de la galería
const initLightbox = () => {
    const images = document.querySelectorAll('.gallery-image');
    images.forEach((img, index) => {
        galleryImages.push({
            src: img.src,
            alt: img.alt,
            index: index
        });
        
        // Agregar evento de clic a cada imagen
        img.addEventListener('click', () => {
            openLightbox(index);
        });

        img.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openLightbox(index);
            }
        });
    });
};

// Abrir el lightbox mostrando la imagen seleccionada
const openLightbox = (index) => {
    currentImageIndex = index;
    updateLightboxImage();
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Evitar scroll
};

// Cerrar el lightbox
const closeLightbox = () => {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restaurar scroll
    currentZoomStep = 0;
    currentPanX = 0;
    currentPanY = 0;
    updateLightboxZoom();
};

// Actualizar la imagen y el texto del lightbox
const updateLightboxImage = () => {
    const image = galleryImages[currentImageIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxImage.style.transformOrigin = 'center';
    lightboxTitle.textContent = image.alt;
    lightboxCounter.textContent = `${currentImageIndex + 1} de ${galleryImages.length}`;
    currentZoomStep = 0;
    currentPanX = 0;
    currentPanY = 0;
    updateLightboxZoom();
};

// Mostrar imagen anterior
const showPrevImage = () => {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
};

// Mostrar imagen siguiente
const showNextImage = () => {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateLightboxImage();
};

// Event listeners para los botones
if (lightboxPrev && lightboxNext && lightboxClose && lightboxBackground) {
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxBackground.addEventListener('click', closeLightbox);
}

if (lightboxZoomIn && lightboxZoomOut && lightboxZoomReset) {
    lightboxZoomIn.addEventListener('click', () => changeLightboxZoom(1));
    lightboxZoomOut.addEventListener('click', () => changeLightboxZoom(-1));
    lightboxZoomReset.addEventListener('click', () => {
        currentZoomStep = 0;
        updateLightboxZoom();
    });
}

if (lightboxImage) {
    lightboxImage.addEventListener('pointerdown', startLightboxPan);
    lightboxImage.addEventListener('pointermove', moveLightboxPan);
    lightboxImage.addEventListener('pointerup', endLightboxPan);
    lightboxImage.addEventListener('pointercancel', endLightboxPan);
    lightboxImage.addEventListener('click', () => {
        if (suppressNextImageClick) {
            suppressNextImageClick = false;
            return;
        }

        if (currentZoomStep === 0) {
            currentZoomStep = 4;
        } else {
            currentZoomStep = 0;
            currentPanX = 0;
            currentPanY = 0;
        }
        updateLightboxZoom();
    });

    lightboxImage.addEventListener('wheel', (event) => {
        event.preventDefault();
        changeLightboxZoom(event.deltaY < 0 ? 1 : -1);
    }, { passive: false });
}

// Navegación con el teclado
document.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
    
    if (e.key === 'ArrowLeft') showPrevImage();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'Escape') closeLightbox();
    if (e.key === '+' || e.key === '=') changeLightboxZoom(1);
    if (e.key === '-' || e.key === '_') changeLightboxZoom(-1);
    if (e.key === '0') {
        currentZoomStep = 0;
        updateLightboxZoom();
    }
});

// Inicializar lightbox cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    if (lightboxModal && lightboxImage && lightboxTitle && lightboxCounter) {
        initLightbox();
    }

    // Alterna la imagen de Neomichi al hacer clic en la sección de contacto.
    const neomichiToggle = document.getElementById('neomichi-toggle');
    if (neomichiToggle) {
        const srcOne = neomichiToggle.dataset.srcOne || '/img/personajes/neomichi/Neomichi1.png';
        const srcTwo = neomichiToggle.dataset.srcTwo || '/img/personajes/neomichi/Neomichi2.png';
        neomichiToggle.dataset.state = 'one';

        neomichiToggle.addEventListener('click', () => {
            const isFirstImage = neomichiToggle.dataset.state === 'one';
            neomichiToggle.src = isFirstImage ? srcTwo : srcOne;
            neomichiToggle.dataset.state = isFirstImage ? 'two' : 'one';
        });
    }

    /* ========== FUNCIONALIDAD INTERACTIVA DEL PORTFOLIO ==========
       Permite mostrar/ocultar descripción al hacer clic en las tarjetas
       - Clic abre la descripción
       - Clic nuevamente cierra la descripción
       - Solo una tarjeta activa a la vez
    ========================================== */
    
    const portfolioBoxes = document.querySelectorAll('.portfolio-box');
    
    portfolioBoxes.forEach(box => {
        box.addEventListener('click', (e) => {
            // Evitar que enlaces dentro de portfolio-layer abran en la misma pestaña
            if (e.target.closest('a')) return;
            
            // Cerrar otros boxes
            portfolioBoxes.forEach(otherBox => {
                if (otherBox !== box) {
                    otherBox.classList.remove('active');
                }
            });
            
            // Toggle del box actual
            box.classList.toggle('active');
        });
    });
    
    // Cerrar portfolio al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.portfolio-box')) {
            portfolioBoxes.forEach(box => {
                box.classList.remove('active');
            });
        }
    });

    /* ========== VISOR GRANDE PARA ANIMACION DIGITAL ==========
       Abre cada video en pantalla grande con navegación lateral.
    ========================================== */
    const animationModal = document.getElementById('animation-modal');
    const animationModalVideo = document.getElementById('animation-modal-video');
    const animationModalTitle = document.getElementById('animation-modal-title');
    const animationModalDescription = document.getElementById('animation-modal-description');
    const animationModalPrev = document.querySelector('.animation-modal-prev');
    const animationModalNext = document.querySelector('.animation-modal-next');
    const animationModalClose = document.querySelector('.animation-modal-close');
    const animationModalBackdrop = document.querySelector('.animation-modal-backdrop');
    const animationCards = Array.from(document.querySelectorAll('.film-card'));

    if (
        animationModal &&
        animationModalVideo &&
        animationModalTitle &&
        animationModalDescription &&
        animationModalPrev &&
        animationModalNext &&
        animationModalClose &&
        animationModalBackdrop &&
        animationCards.length
    ) {
        let activeAnimationIndex = 0;

        const openAnimationModal = (index, autoplay = false) => {
            const safeIndex = (index + animationCards.length) % animationCards.length;
            activeAnimationIndex = safeIndex;

            const card = animationCards[safeIndex];
            const video = card.querySelector('video');
            if (!video) return;

            animationModalVideo.src = video.currentSrc || video.getAttribute('src') || '';
            animationModalTitle.textContent = card.dataset.title || 'Animación Digital';
            animationModalDescription.textContent = card.dataset.description || '';

            animationModal.classList.add('active');
            animationModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            animationModalVideo.currentTime = 0;
            if (autoplay) {
                animationModalVideo.play().catch(() => {});
            }
        };

        const closeAnimationModal = () => {
            animationModalVideo.pause();
            animationModalVideo.removeAttribute('src');
            animationModalVideo.load();
            animationModal.classList.remove('active');
            animationModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = 'auto';
        };

        const showNextAnimation = () => {
            openAnimationModal(activeAnimationIndex + 1, true);
        };

        const showPrevAnimation = () => {
            openAnimationModal(activeAnimationIndex - 1, true);
        };

        animationCards.forEach((card, index) => {
            const cardVideo = card.querySelector('video');
            if (!cardVideo) return;

            cardVideo.addEventListener('click', (e) => {
                e.preventDefault();
                openAnimationModal(index, false);
            });

            cardVideo.addEventListener('play', () => {
                cardVideo.pause();
                openAnimationModal(index, true);
            });
        });

        animationModalNext.addEventListener('click', showNextAnimation);
        animationModalPrev.addEventListener('click', showPrevAnimation);
        animationModalClose.addEventListener('click', closeAnimationModal);
        animationModalBackdrop.addEventListener('click', closeAnimationModal);

        document.addEventListener('keydown', (e) => {
            if (!animationModal.classList.contains('active')) return;

            if (e.key === 'ArrowRight') showNextAnimation();
            if (e.key === 'ArrowLeft') showPrevAnimation();
            if (e.key === 'Escape') closeAnimationModal();
        });
    }
});


