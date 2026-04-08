document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Sticky Navbar
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled-nav');
                navbar.classList.remove('bg-transparent', 'py-6', 'text-silver-white');
                navbar.classList.add('bg-white', 'py-3', 'text-gray-900', 'shadow-md');
            } else {
                navbar.classList.remove('scrolled-nav', 'bg-white', 'py-3', 'text-gray-900', 'shadow-md');
                navbar.classList.add('bg-transparent', 'py-6');
            }
        });
        
        // Initial check on load
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled-nav');
            navbar.classList.remove('bg-transparent', 'py-6', 'text-silver-white');
            navbar.classList.add('bg-white', 'py-3', 'text-gray-900', 'shadow-md');
        }
    }

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Optional: Stop observing once animated
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .slide-up, .slide-left, .slide-right').forEach(el => {
        observer.observe(el);
    });

    // Lightbox for Gallery
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-lightbox');
    
    if (lightbox && lightboxImg && closeBtn) {
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const img = item.querySelector('img');
                if (img) {
                    lightboxImg.src = img.src;
                    lightbox.style.display = 'flex';
                    setTimeout(() => lightbox.style.opacity = '1', 10);
                }
            });
        });

        const closeLightbox = () => {
            lightbox.style.display = 'none';
        };

        closeBtn.addEventListener('click', closeLightbox);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.style.display === 'flex') {
                closeLightbox();
            }
        });
    }

    // Service Modal Logic
    const serviceCards = document.querySelectorAll('.service-card-trigger');
    const serviceModal = document.getElementById('service-modal');
    
    if (serviceModal) {
        const modalTitle = document.getElementById('modal-title');
        const modalDesc = document.getElementById('modal-desc');
        const modalImg = document.getElementById('modal-img');
        const closeModalBtn = document.querySelector('.close-modal');

        serviceCards.forEach(card => {
            card.addEventListener('click', (e) => {
                // Prevent routing if it's a link
                if (e.target.tagName !== 'A') {
                    const title = card.getAttribute('data-title');
                    const desc = card.getAttribute('data-desc');
                    const img = card.getAttribute('data-img');
                    
                    if(modalTitle) modalTitle.textContent = title;
                    if(modalDesc) modalDesc.innerHTML = desc;
                    if(modalImg) modalImg.src = img;
                    
                    serviceModal.classList.add('open');
                    document.body.style.overflow = 'hidden'; // Stop background scrolling
                }
            });
        });

        const closeServiceModal = () => {
            serviceModal.classList.remove('open');
            document.body.style.overflow = '';
        };

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', closeServiceModal);
        }

        serviceModal.addEventListener('click', (e) => {
            if (e.target === serviceModal) {
                closeServiceModal();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && serviceModal.classList.contains('open')) {
                closeServiceModal();
            }
        });
    }

    // Form Submission Handling (Prevent Default for Demo)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for reaching out! We will contact you soon.');
            form.reset();
        });
    });
});
