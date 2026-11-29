
// ===============================
// Mobile Menu Toggle
// ===============================

const menu = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

if (menu && navbar) {

    menu.onclick = () => {
        menu.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };

    window.addEventListener('scroll', () => {
        menu.classList.remove('bx-x');
        navbar.classList.remove('active');
    });

    document.querySelectorAll('.navbar a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('bx-x');
            navbar.classList.remove('active');
        });
    });
}


// ===============================
// Typed.js Animation
// ===============================

const typedElement = document.querySelector('.multiple-text');

if (typedElement && typeof Typed !== 'undefined') {

    new Typed('.multiple-text', {
        strings: [
            'Manual QA Engineer',
            'Software Tester',
            'Quality Assurance Engineer',
            'Web Application Tester',
            'Android Application Tester'
        ],
        typeSpeed: 60,
        backSpeed: 40,
        backDelay: 1500,
        startDelay: 500,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });

} else if (typedElement) {
    console.error('Typed.js library not loaded!');
}


// ===============================
// EmailJS Initialization
// ===============================

if (typeof emailjs !== 'undefined') {

    emailjs.init({
        publicKey: "jraUHXDBr1IJhDSOd"
    });

} else {
    console.error('EmailJS library not loaded!');
}


// ===============================
// Contact Form Submission
// ===============================

const contactForm = document.querySelector('#contact-form');

if (contactForm) {

    contactForm.addEventListener('submit', function (event) {

        event.preventDefault();

        const sendBtn = document.querySelector('#send-btn');
        const status = document.querySelector('#form-status');

        if (typeof emailjs === 'undefined') {
            status.textContent = 'Email service is unavailable.';
            status.style.color = 'red';
            return;
        }

        if (!sendBtn || !status) {
            console.error('Contact form button or status element is missing.');
            return;
        }

        sendBtn.disabled = true;
        sendBtn.textContent = 'Sending...';

        status.textContent = '';

        emailjs.sendForm(
            'service_5j70aeq',
            'template_phm22mj',
            contactForm
        )

        .then(() => {

            status.textContent = 'Message sent successfully!';
            status.style.color = 'green';

            contactForm.reset();

        })

        .catch((error) => {

            console.error('EmailJS Error:', error);

            status.textContent =
                'Failed to send message. Please try again.';

            status.style.color = 'red';

        })

        .finally(() => {

            sendBtn.disabled = false;
            sendBtn.textContent = 'Send Message';

        });

    });

}
