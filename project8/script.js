document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const navigateButtons = document.querySelectorAll('[data-navigate]');
    const footerLinks = document.querySelectorAll('footer a[data-page]');

    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        const activeNavLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
        if (activeNavLink) {
            activeNavLink.classList.add('active');
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
            window.location.hash = pageId;
        });
    });

    navigateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const pageId = this.getAttribute('data-navigate');
            showPage(pageId);
            window.location.hash = pageId;
        });
    });

    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
            window.location.hash = pageId;
        });
    });

    mobileToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !phone || !service || !message) {
                formMessage.textContent = 'Please fill out all fields.';
                formMessage.className = 'form-message error';
                return;
            }

            if (!validateEmail(email)) {
                formMessage.textContent = 'Please enter a valid email address.';
                formMessage.className = 'form-message error';
                return;
            }

            formMessage.textContent = 'Thank you for your message! We will get back to you within 24 hours.';
            formMessage.className = 'form-message success';

            contactForm.reset();

            setTimeout(function() {
                formMessage.className = 'form-message';
                formMessage.textContent = '';
            }, 5000);
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    if (window.location.hash) {
        const pageId = window.location.hash.substring(1);
        if (document.getElementById(pageId)) {
            showPage(pageId);
        }
    } else {
        showPage('home');
    }

    window.addEventListener('hashchange', function() {
        const pageId = window.location.hash.substring(1);
        if (pageId && document.getElementById(pageId)) {
            showPage(pageId);
        }
    });

    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop;
    });
});
