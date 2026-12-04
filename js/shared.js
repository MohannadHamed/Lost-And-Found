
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

//Scroll to Top Feature
const scrollTopBtn = document.getElementById("scroll-top-btn");

if (scrollTopBtn) {
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
    top: 0,
    behavior: "smooth"
    });
});
}


let themeBtn = document.getElementById("theme-toggle");
let isDark = localStorage.getItem("theme") === "dark";

if (isDark) {
    document.body.classList.add("dark");
    if (themeBtn) themeBtn.textContent = "Light Mode";
}
if(themeBtn)
{themeBtn.addEventListener("click", function () {
    isDark = !isDark;
    document.body.classList.toggle("dark", isDark);

    if (isDark) {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "Dark Mode";
        }
});
}