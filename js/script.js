// Scroll Reveal Animation
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});

// Initialize EmailJS
emailjs.init("4qkq6HV5YyxmPIQyo");

// Elements
const form = document.getElementById("contact-form");
const button = document.getElementById("button");
const popup = document.getElementById("success-popup");
const closePopup = document.getElementById("close-popup");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Disable button + change text + add spinner
    button.classList.add("disabled");
    button.innerHTML = `<div class="spinner"></div> Sending...`;

    // Send Email
    emailjs.sendForm("service_093vl4j", "template_3gwipxt", this)
        .then(() => {
            // Show popup
            popup.style.display = "flex";

            // Reset button
            button.classList.remove("disabled");
            button.innerHTML = `Send Message`;

            // Clear form
            form.reset();
        })
        .catch(error => {
            console.error("EmailJS Error:", error);
            alert("Failed to send message. Please try again.");

            button.classList.remove("disabled");
            button.innerHTML = `Send Message`;
        });
});

// Close popup
closePopup.addEventListener("click", () => {
    popup.style.display = "none";
});
