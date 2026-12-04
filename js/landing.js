const greeting = document.getElementById("greeting");
const hour = new Date().getHours();
if (hour < 12) {
    greeting.textContent = "Good morning!\nWelcome to Lost & Found.";
} else if (hour < 18) {
    greeting.textContent = "Good afternoon!\nWelcome to Lost & Found.";
} else {
    greeting.textContent = "Good evening!\nWelcome to Lost & Found.";
}

const revealElements = document.querySelectorAll(".reveal");
function revealOnScroll() {
    revealElements.forEach(function (element) {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100 && elementTop > 0) {
            element.classList.add("active");
        } else {
            element.classList.remove("active")
        }
    })
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();