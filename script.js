/*==================== toggle icon navbar ====================*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-x');
    navbar.classList.toggle('active');
};

/*===============Scroll sections active Link===============*/
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window, scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });
    /*=============== Sticky navbar ===============*/
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window.scrollY > 100);

    /*remove toggle icon and navbar when click navbar link (scroll)*/
    menuIcon.classList.remove('fa-x');
    navbar.classList.remove('active');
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
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxBackground = document.querySelector('.lightbox-background');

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
};

// Actualizar la imagen y el texto del lightbox
const updateLightboxImage = () => {
    const image = galleryImages[currentImageIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxTitle.textContent = image.alt;
    lightboxCounter.textContent = `${currentImageIndex + 1} de ${galleryImages.length}`;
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
lightboxPrev.addEventListener('click', showPrevImage);
lightboxNext.addEventListener('click', showNextImage);
lightboxClose.addEventListener('click', closeLightbox);
lightboxBackground.addEventListener('click', closeLightbox);

// Navegación con el teclado
document.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('active')) return;
    
    if (e.key === 'ArrowLeft') showPrevImage();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'Escape') closeLightbox();
});

// Inicializar lightbox cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initLightbox);


