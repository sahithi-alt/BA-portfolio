/* =====================================
   SAHITHI - BUSINESS ANALYST PORTFOLIO
   JavaScript Functionality
   ===================================== */

// Welcome message
console.log("Welcome to Sahithi's Portfolio!");


// Smooth scrolling for navigation links

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(event) {

        const targetId = this.getAttribute('href');

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});


// Highlight active navigation section

const sections = document.querySelectorAll('section');

const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {

    let currentSection = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }

    });

    navLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }

    });

});


// Automatic copyright year

const footer = document.querySelector('footer');

if (footer) {

    footer.innerHTML = `
        <p>© ${new Date().getFullYear()} Sahithi |
        Business Analyst Portfolio. All Rights Reserved.</p>
    `;
}
