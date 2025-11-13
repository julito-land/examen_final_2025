// MODIFICACIÓN EN script.js:
// 1. Mantenemos el Intersection Observer (Scroll Reveal)

const sections = document.querySelectorAll('.fade-in-section');
const observerOptions = { /* ... opciones ... */ threshold: 0.2 };

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// 2. Eliminamos la función scrollToSection y el listener de 'contact-button' de index.html
// 3. Mantenemos la lógica del formulario solo para 'contacto.html'

document.addEventListener('DOMContentLoaded', () => {
    const formContacto = document.getElementById('formContacto');
    const formMessage = document.getElementById('form-message');

    // Solo ejecuta si el formulario existe en la página actual (ej. contacto.html)
    if (formContacto) { 
        formContacto.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            // Simulación de envío
            formMessage.classList.remove('hidden', 'error');
            formMessage.classList.add('success');
            formMessage.textContent = '✅ Mensaje enviado con éxito. Pronto nos pondremos en contacto.';
            
            formContacto.reset();

            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 5000);
        });
    }

    // Lógica para el carrusel (solo en index.html)
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 5000; 

        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        slides[currentSlide].classList.add('active');
        setInterval(nextSlide, slideInterval);
    }
});