const navToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');


navToggle.addEventListener('click', () => {
navLinks.classList.toggle('show');
});