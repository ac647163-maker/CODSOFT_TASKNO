
// MOBILE NAVIGATION

const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const icon = menuIcon.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        const icon = menuIcon.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    // CHECK EMPTY FIELDS

    if (name === "" || email === "" ||
        subject === "" || message === "") {

        showMessage("Please fill in all fields.", "red");

        return;

    }


    // EMAIL VALIDATION

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        showMessage("Please enter a valid email address.", "red");

        return;

    }


    // SUCCESS MESSAGE

    showMessage(
        "Thank you, " + name + "! Your form has been validated successfully.",
        "green"
    );

    contactForm.reset();

});


// DISPLAY FORM MESSAGE

function showMessage(message, color) {

    formMessage.textContent = message;

    formMessage.style.color = color;

}
