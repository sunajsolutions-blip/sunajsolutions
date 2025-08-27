// Typing Effect
const typedText = document.getElementById("typed-text");
const words = ["Hardware AMC", "Networking Solutions", "Cybersecurity", "IT Support"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    let currentWord = words[wordIndex];
    let displayText = isDeleting
        ? currentWord.substring(0, charIndex--)
        : currentWord.substring(0, charIndex++);

    typedText.textContent = displayText;

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(type, 1000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 200);
    } else {
        setTimeout(type, isDeleting ? 100 : 150);
    }
}
type();

// Product Toggle
function toggleDetails(id) {
    document.getElementById(id).classList.toggle("show");
}

// Scroll Animation
const fadeElements = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
    fadeElements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            el.classList.add('show');
        }
    });
});

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let successMessage = document.getElementById("successMessage");

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields.");
        return;
    }
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
        alert("Invalid email format.");
        return;
    }

    successMessage.style.display = "block";
    document.getElementById("contactForm").reset();
});
