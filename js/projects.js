
/* =========================================
   PIKEEII-TECH
   PROJECTS PAGE INTERACTIONS
========================================= */


/* 01. PROJECT CATEGORY FILTER */

const categoryButtons = document.querySelectorAll(".category-card");

const projectCards = document.querySelectorAll(".project-card");

const emptyMessage = document.getElementById("empty-message");


categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        categoryButtons.forEach(item => {
            item.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        let visibleCount = 0;

        projectCards.forEach(card => {

            const cardCategory = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                cardCategory === selectedCategory;

            if (shouldShow) {

                card.hidden = false;
                visibleCount++;

                card.classList.remove("filter-enter");

                // Restart entrance animation
                void card.offsetWidth;

                card.classList.add("filter-enter");

            } else {

                card.hidden = true;

            }

        });

        // Display message if no projects exist
        if (emptyMessage) {
            emptyMessage.hidden = visibleCount !== 0;
        }

    });

});


/* 02. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.querySelector(".nav-links");


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    // Close navigation after selecting a link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


    // Close navigation when clicking outside
    document.addEventListener("click", event => {

        if (
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {

            navLinks.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


/* 03. LIQUID MOUSE GLOW */

const supportsHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;


if (supportsHover) {

    projectCards.forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

        });

    });

}


/* 04. SCROLL REVEAL */

const revealElements = document.querySelectorAll(
    ".category-card, .project-card, .collaboration-section"
);


if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add("revealed");
    });

}


/* 05. BUTTON RIPPLE EFFECT */

document.querySelectorAll(".btn-primary, .btn-outline").forEach(button => {

    button.addEventListener("pointerdown", event => {

        if (event.pointerType === "mouse" && event.button !== 0) {
            return;
        }

        const rect = button.getBoundingClientRect();

        const ripple = document.createElement("span");

        const size = Math.max(rect.width, rect.height);

        ripple.className = "button-ripple";

        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;

        ripple.style.left = `${event.clientX - rect.left - size / 2}px`;

        ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

        button.appendChild(ripple);

        ripple.addEventListener("animationend", () => {
            ripple.remove();
        });

    });

});


console.log("PIKEEII-TECH Projects Page Loaded Successfully.");
