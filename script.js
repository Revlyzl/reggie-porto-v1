// highlight the nav link of the section currently on screen
const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('main section[id]');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
    });
}, { rootMargin: '-45% 0px -50% 0px' }); // a section counts as "active" when it crosses the middle of the screen

sections.forEach((section) => observer.observe(section));


// footer year updates itself
document.getElementById('year').textContent = new Date().getFullYear();
