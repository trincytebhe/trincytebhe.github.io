// Select the message area
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Validate the contact form
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "red";
    } else {
        formMessage.textContent = "Thank you! Your message has been received.";
        formMessage.style.color = "green";

        contactForm.reset();
    }
});
// Dark and light mode feature
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});
