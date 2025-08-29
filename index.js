const navLinks = document.getElementById('nav-bar-links');
const navToggle = document.getElementById('nav-bar-toggle');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle("show");
})