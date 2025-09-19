// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== MENÚ HAMBURGUESA =====
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
        });
    });
    
    // ===== HEADER SCROLL EFFECT =====
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
    });
    
    // ===== SMOOTH SCROLLING =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== TABS DE CATEGORÍAS =====
    const categoryTabs = document.querySelectorAll('.tab-btn');
    const categoryPanels = document.querySelectorAll('.category-panel');
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Remover clase active de todos los tabs y panels
            categoryTabs.forEach(t => t.classList.remove('active'));
            categoryPanels.forEach(p => p.classList.remove('active'));
            
            // Agregar clase active al tab clickeado y su panel correspondiente
            this.classList.add('active');
            document.getElementById(category).classList.add('active');
        });
    });
    
    // ===== SLIDERS DE CATEGORÍAS =====
    function initializeSliders() {
        const sliders = document.querySelectorAll('.category-slider');
        
        sliders.forEach(slider => {
            const images = slider.querySelectorAll('.slider-img');
            const prevBtn = slider.querySelector('.prev');
            const nextBtn = slider.querySelector('.next');
            let currentIndex = 0;
            
            if (images.length <= 1) {
                // Si solo hay una imagen, ocultar controles
                if (prevBtn) prevBtn.style.display = 'none';
                if (nextBtn) nextBtn.style.display = 'none';
                return;
            }
            
            function showImage(index) {
                images.forEach(img => img.classList.remove('active'));
                images[index].classList.add('active');
            }
            
            if (prevBtn) {
                prevBtn.addEventListener('click', function() {
                    currentIndex = currentIndex > 0 ? currentIndex - 1 : images.length - 1;
                    showImage(currentIndex);
                });
            }
            
            if (nextBtn) {
                nextBtn.addEventListener('click', function() {
                    currentIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0;
                    showImage(currentIndex);
                });
            }
            
            // Auto-slide cada 5 segundos
            setInterval(() => {
                currentIndex = currentIndex < images.length - 1 ? currentIndex + 1 : 0;
                showImage(currentIndex);
            }, 5000);
        });
    }
    
    initializeSliders();
    
    // ===== SLIDER DE TESTIMONIOS =====
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialPrevBtn = document.querySelector('.testimonials-controls .prev');
    const testimonialNextBtn = document.querySelector('.testimonials-controls .next');
    let currentTestimonial = 0;
    
    function showTestimonial(index) {
        testimonialCards.forEach(card => card.classList.remove('active'));
        testimonialCards[index].classList.add('active');
    }
    
    if (testimonialPrevBtn) {
        testimonialPrevBtn.addEventListener('click', function() {
            currentTestimonial = currentTestimonial > 0 ? currentTestimonial - 1 : testimonialCards.length - 1;
            showTestimonial(currentTestimonial);
        });
    }
    
    if (testimonialNextBtn) {
        testimonialNextBtn.addEventListener('click', function() {
            currentTestimonial = currentTestimonial < testimonialCards.length - 1 ? currentTestimonial + 1 : 0;
            showTestimonial(currentTestimonial);
        });
    }
    
    // Auto-slide testimonios cada 7 segundos
    setInterval(() => {
        currentTestimonial = currentTestimonial < testimonialCards.length - 1 ? currentTestimonial + 1 : 0;
        showTestimonial(currentTestimonial);
    }, 7000);
    
    // ===== TABS DEL PROCESO =====
    const processTabs = document.querySelectorAll('.process-tab');
    const processSteps = document.querySelectorAll('.process-step');
    
    processTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const step = this.getAttribute('data-step');
            
            // Remover clase active de todos los tabs y steps
            processTabs.forEach(t => t.classList.remove('active'));
            processSteps.forEach(s => s.classList.remove('active'));
            
            // Agregar clase active al tab clickeado y su step correspondiente
            this.classList.add('active');
            document.getElementById(`step-${step}`).classList.add('active');
        });
    });
    
    // ===== PANEL DE CONTACTO LATERAL =====
    const contactTrigger = document.getElementById('contactTrigger');
    const contactPanel = document.getElementById('contactPanel');
    const closeContact = document.getElementById('closeContact');
    const copyPhoneBtn = document.getElementById('copyPhoneBtn');
    const contactForm = document.getElementById('contactForm');
    
    contactTrigger.addEventListener('click', function() {
        contactPanel.classList.toggle('active');
    });
    
    closeContact.addEventListener('click', function() {
        contactPanel.classList.remove('active');
    });
    
    // Cerrar panel al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!contactTrigger.contains(e.target) && !contactPanel.contains(e.target)) {
            contactPanel.classList.remove('active');
        }
    });
    
    // Copiar número de teléfono
    copyPhoneBtn.addEventListener('click', function() {
        const phoneNumber = '+593 99 697 6759';
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(phoneNumber).then(() => {
                showCopyNotification('Número copiado al portapapeles');
            }).catch(() => {
                fallbackCopyTextToClipboard(phoneNumber);
            });
        } else {
            fallbackCopyTextToClipboard(phoneNumber);
        }
    });
    
    // Manejar envío del formulario
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const nombre = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const telefono = contactForm.querySelector('input[type="tel"]').value;
        const servicio = contactForm.querySelector('select').value;
        const mensaje = contactForm.querySelector('textarea').value;
        
        // Crear mensaje para WhatsApp
        let whatsappMessage = `Hola, me interesa agendar una cita.%0A%0A`;
        whatsappMessage += `*Nombre:* ${nombre}%0A`;
        whatsappMessage += `*Email:* ${email}%0A`;
        whatsappMessage += `*Teléfono:* ${telefono}%0A`;
        whatsappMessage += `*Servicio:* ${servicio}%0A`;
        if (mensaje) {
            whatsappMessage += `*Mensaje:* ${mensaje}%0A`;
        }
        
        // Abrir WhatsApp con el mensaje
        window.open(`https://wa.me/593996976759?text=${whatsappMessage}`, '_blank');
        
        // Mostrar notificación de éxito
        showCopyNotification('Redirigiendo a WhatsApp...');
        
        // Cerrar panel después de un momento
        setTimeout(() => {
            contactPanel.classList.remove('active');
            contactForm.reset();
        }, 1500);
    });
    
    function fallbackCopyTextToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            showCopyNotification('Número copiado al portapapeles');
        } catch (err) {
            showCopyNotification('No se pudo copiar el número');
        }
        
        document.body.removeChild(textArea);
    }
    
    function showCopyNotification(message) {
        // Crear notificación temporal
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 10000;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideInRight 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2000);
    }
    
    // ===== ANIMACIONES DE SCROLL =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animaciones
    const animatedElements = document.querySelectorAll('.section-header, .category-panel, .testimonial-card, .process-step, .outfit-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
    
    // ===== ENLACES DEL FOOTER A CATEGORÍAS =====
    const footerCategoryLinks = document.querySelectorAll('a[data-category]');
    footerCategoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            
            // Navegar a la sección de categorías
            const categoriesSection = document.getElementById('categorias');
            const headerHeight = header.offsetHeight;
            const targetPosition = categoriesSection.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Activar la categoría correspondiente después de un pequeño delay
            setTimeout(() => {
                // Remover clase active de todos los tabs y panels
                categoryTabs.forEach(t => t.classList.remove('active'));
                categoryPanels.forEach(p => p.classList.remove('active'));
                
                // Activar la categoría específica
                const targetTab = document.querySelector(`[data-category="${category}"]`);
                const targetPanel = document.getElementById(category);
                
                if (targetTab && targetPanel) {
                    targetTab.classList.add('active');
                    targetPanel.classList.add('active');
                }
            }, 800);
        });
    });
    
    // ===== LAZY LOADING PARA IMÁGENES =====
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // ===== EFECTOS DE HOVER MEJORADOS =====
    const outfitItems = document.querySelectorAll('.outfit-item');
    outfitItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ===== PRELOADER SIMPLE =====
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Animar elementos del hero
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroCta = document.querySelector('.hero-cta');
        
        if (heroTitle) {
            heroTitle.style.animation = 'fadeInUp 0.8s ease-out 0.2s both';
        }
        if (heroSubtitle) {
            heroSubtitle.style.animation = 'fadeInUp 0.8s ease-out 0.4s both';
        }
        if (heroCta) {
            heroCta.style.animation = 'fadeInUp 0.8s ease-out 0.6s both';
        }
    });
    
    // ===== MANEJO DE ERRORES DE IMÁGENES =====
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            // Si una imagen falla al cargar, ocultar su contenedor padre si es un outfit-item
            if (this.classList.contains('outfit-img')) {
                const outfitItem = this.closest('.outfit-item');
                if (outfitItem) {
                    outfitItem.style.display = 'none';
                }
            }
        });
    });
    
    // ===== ANALYTICS Y TRACKING (opcional) =====
    // Trackear clics en botones de WhatsApp
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', function() {
            // Aquí se puede agregar código de analytics
            console.log('WhatsApp link clicked:', this.href);
        });
    });
    
    // ===== OPTIMIZACIÓN DE RENDIMIENTO =====
    // Debounce para eventos de scroll
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(function() {
            // Código adicional de scroll si es necesario
        }, 10);
    }, { passive: true });
    
});

// ===== ANIMACIONES CSS ADICIONALES =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .loaded .hero-title,
    .loaded .hero-subtitle,
    .loaded .hero-cta {
        opacity: 0;
    }
`;
document.head.appendChild(style);

