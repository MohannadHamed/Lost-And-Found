const greeting = document.getElementById("greeting");

if (greeting) {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = "Good morning!\nWelcome to Lost & Found.";
    } else if (hour < 18) {
        greeting.textContent = "Good afternoon!\nWelcome to Lost & Found.";
    } else {
        greeting.textContent = "Good evening!\nWelcome to Lost & Found.";
    }
}


const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(function (element) {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();