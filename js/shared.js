
// Elements used on every page
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

// Hover effect
for (let i = 0; i < navItems.length; i++) {

    navItems[i].addEventListener('mouseover', function () {
        navItems[i].classList.add('highlight');
    });

    navItems[i].addEventListener('mouseout', function () {
        navItems[i].classList.remove('highlight');
    });

}

// Mobile menu
if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', function () {
        navLinks.classList.toggle('open');
    });

}
