// assets/js/main.js

document.addEventListener('DOMContentLoaded', function() {

    // ================== MOBILE MENU TOGGLE ==================
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // ================== SMOOTH SCROLLING ==================
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Close mobile menu when clicking a link
            if (mobileMenu) {
                mobileMenu.classList.add('hidden');
            }

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                e.preventDefault();
                
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ================== ACTIVE NAV LINK ON SCROLL ==================
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('nav a');

    function onScroll() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('text-blue-600', 'font-semibold');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('text-blue-600', 'font-semibold');
            }
        });
    }

    window.addEventListener('scroll', onScroll);

    // ================== CONTACT FORM HANDLING ==================
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'mt-4 p-4 bg-green-100 text-green-700 rounded-lg text-center';
                successMessage.textContent = 'Thank you! Your message has been sent successfully.';
                
                contactForm.appendChild(successMessage);
                
                // Reset form
                contactForm.reset();
                
                // Remove success message after 5 seconds
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
            }
        });
    }

    // ================== TAILWIND SCRIPT INITIALIZATION (if needed) ==================
    // You can add more custom Tailwind configurations here if you expand later

    console.log('%cJoy Oshoba Portfolio Website Loaded Successfully!', 'color: #3b82f6; font-weight: bold;');
});