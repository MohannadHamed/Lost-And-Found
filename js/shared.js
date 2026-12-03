
// Hover effect on nav links
const navItems = document.querySelectorAll('.nav-links a');

navItems.forEach(function (item) {
    item.addEventListener('mouseover', function () {
        item.classList.add('highlight');
    });

    item.addEventListener('mouseout', function () {
        item.classList.remove('highlight');
    });
});
