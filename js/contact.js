
/* =========================================
   PIKEEII-TECH CONTACT PAGE
   JAVASCRIPT
========================================= */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    /* CLOSE MOBILE MENU AFTER CLICKING A LINK */

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* LIQUID TOUCH EFFECT */

const liquidCards = document.querySelectorAll(".liquid-card");

liquidCards.forEach(card => {

    card.addEventListener("pointermove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;

        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);

        card.style.setProperty("--mouse-y", `${y}px`);

    });

});


/* CHARACTER COUNTER */

const messageInput = document.getElementById("message");

const charCount = document.getElementById("charCount");

if (messageInput && charCount) {

    messageInput.addEventListener("input", () => {

        charCount.textContent = messageInput.value.length;

    });

    // Display initial character count

    charCount.textContent = messageInput.value.length;

}


/* =========================================
   CONTACT FORM - EXPRESS BACKEND API
========================================= */


/* FORM ELEMENTS */

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");


/* EXPRESS BACKEND ENDPOINT */

const API_URL = "http://localhost:5000/api/inquiries";


/* STATUS MESSAGE FUNCTION */

function showStatus(message, type) {

    if (!formStatus) return;

    formStatus.textContent = message;

    formStatus.className = `form-status ${type}`;

}


/* SUBMIT CONTACT FORM */

if (contactForm) {

    contactForm.addEventListener("submit", async event => {

        // Prevent default HTML form submission

        event.preventDefault();


        // Browser validation

        if (!contactForm.reportValidity()) {

            return;

        }


        // Collect form information

        const inquiryData = {

            name: document.getElementById("name").value.trim(),

            email: document.getElementById("email").value.trim(),

            subject: document.getElementById("subject").value.trim(),

            message: messageInput.value.trim()

        };


        // Check empty fields

        if (
            !inquiryData.name ||
            !inquiryData.email ||
            !inquiryData.subject ||
            !inquiryData.message
        ) {

            showStatus("Please complete all fields.", "error");

            return;

        }


        // Validate email format

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(inquiryData.email)) {

            showStatus("Please enter a valid email address.", "error");

            return;

        }


        // Find submit button and its text

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const buttonText = submitButton?.querySelector("span");

        const originalButtonText = buttonText?.textContent;


        // Prevent repeated submissions

        if (submitButton) {

            submitButton.disabled = true;

            submitButton.setAttribute("aria-busy", "true");

        }

        if (buttonText) {

            buttonText.textContent = "Sending...";

        }


        // Display loading status

        showStatus("Sending your inquiry...", "loading");


        try {

            // Send inquiry to Express backend

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(inquiryData)

            });


            // Read server response

            const data = await response.json();


            // Handle backend errors

            if (!response.ok) {

                const errorMessage = Array.isArray(data.errors)

                    ? data.errors.join(" ")

                    : data.message || "Unable to submit your inquiry.";

                throw new Error(errorMessage);

            }


            // SUCCESS

            const reference = data.inquiry?.id;

            showStatus(

                reference !== undefined

                    ? `Your inquiry was received successfully! Reference: #${reference}`

                    : "Your inquiry was received successfully!",

                "success"

            );


            // Clear form after successful submission

            contactForm.reset();


            // Reset character counter

            if (messageInput && charCount) {

                charCount.textContent = "0";

            }


        } catch (error) {

            // Log error for debugging

            console.error("Contact form submission error:", error);


            // Display error message

            showStatus(

                error.message || "Something went wrong. Please try again.",

                "error"

            );


        } finally {

            // Re-enable submit button

            if (submitButton) {

                submitButton.disabled = false;

                submitButton.removeAttribute("aria-busy");

            }


            // Restore original button text

            if (buttonText && originalButtonText !== undefined) {

                buttonText.textContent = originalButtonText;

            }

        }

    });

}
