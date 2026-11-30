
// Initialize EmailJS
emailjs.init({
    publicKey: "e50poUJ26GSEqo5AZ"
});

// Select Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const sendButton = contactForm.querySelector(
            'input[type="submit"]'
        );

        sendButton.disabled = true;
        sendButton.value = "Sending...";

        emailjs.sendForm(
            "service_b3hnagg",
            "template_08y7qhl",
            contactForm
        )
        .then(function() {

            alert("Your message has been sent successfully!");

            contactForm.reset();

        })
        .catch(function(error) {

            console.error("EmailJS Error:", error);

            alert("Message could not be sent. Please try again.");

        })
        .finally(function() {

            sendButton.disabled = false;
            sendButton.value = "Send Message";

        });

    });

}

  