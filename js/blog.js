
document.addEventListener("DOMContentLoaded", () => {

    // ==================================
    // MOBILE NAVIGATION
    // ==================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", event => {
            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // ==================================
    // ARTICLE SEARCH AND FILTERING
    // ==================================

    const articleCards = [
        ...document.querySelectorAll(".article-card")
    ];

    const searchInput = document.getElementById("articleSearch");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const categoryCards = document.querySelectorAll(".category-card");
    const articleCount = document.getElementById("articleCount");
    const emptyState = document.getElementById("emptyState");

    let activeFilter = "all";

    function filterArticles() {

        const searchTerm = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        let visibleCount = 0;

        articleCards.forEach(card => {

            const category = card.dataset.category;
            const content = card.textContent.toLowerCase();

            const matchesCategory =
                activeFilter === "all" ||
                category === activeFilter;

            const matchesSearch =
                content.includes(searchTerm);

            const isVisible =
                matchesCategory && matchesSearch;

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }

        });

        if (articleCount) {
            articleCount.textContent =
                `${visibleCount} ARTICLES`;
        }

        if (emptyState) {
            emptyState.hidden = visibleCount !== 0;
        }
    }


    function setFilter(filter) {

        activeFilter = filter;

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === filter
            );
        });

        filterArticles();

    }


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {
            setFilter(button.dataset.filter);
        });

    });


    categoryCards.forEach(card => {

        card.addEventListener("click", () => {

            setFilter(card.dataset.filter);

            document.getElementById("articles")
                ?.scrollIntoView({ behavior: "smooth" });

        });

    });


    if (searchInput) {
        searchInput.addEventListener("input", filterArticles);
    }


    // ==================================
    // ARTICLE PREVIEW MODAL
    // ==================================

    const articleModal = document.getElementById("articleModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalClose = document.getElementById("modalClose");
    const modalBackdrop = document.getElementById("modalBackdrop");

    const articleDescriptions = {

        "Understanding How the Internet Works":
            "Explore how devices communicate across networks. Learn about browsers, servers, DNS, IP addresses, HTTP and the journey of data across the internet.",

        "HTML, CSS and JavaScript: Understanding Their Roles":
            "HTML creates the structure of a webpage, CSS controls its presentation and JavaScript adds behaviour and interactivity. Learn how these technologies work together.",

        "Frontend vs Backend: What Happens Behind a Website?":
            "Understand the frontend, backend and database layers. Explore how user requests travel between a browser, server and database.",

        "How Artificial Intelligence Is Changing Software Development":
            "Discover how AI can assist developers with code generation, debugging, documentation, testing and automation.",

        "Why Businesses Need Management Information Systems":
            "Explore how management information systems help businesses organise data, manage operations, monitor performance and make informed decisions.",

        "Getting Started With SQL and Database Management":
            "Learn the fundamentals of relational databases, tables, rows, columns and SQL commands used to retrieve and manage information.",

        "Building BMS v2.0: From Idea to Business Solution":
            "Follow the development of BMS v2.0, from identifying business needs to planning modules, designing databases and building a connected management platform.",

        "Learning to Build Technology, One Project at a Time":
            "A personal development journey covering learning new technologies, experimenting with ideas, solving problems and turning concepts into working projects."
    };


    function openArticle(title) {

        if (!articleModal) return;

        modalTitle.textContent = title;

        modalDescription.textContent =
            articleDescriptions[title] ||
            "This article is being prepared for publication.";

        articleModal.hidden = false;
        document.body.classList.add("modal-open");

        modalClose?.focus();
    }


    function closeArticle() {

        if (!articleModal) return;

        articleModal.hidden = true;
        document.body.classList.remove("modal-open");

    }


    document.querySelectorAll("[data-read]").forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            openArticle(link.dataset.read);

        });

    });


    modalClose?.addEventListener("click", closeArticle);
    modalBackdrop?.addEventListener("click", closeArticle);


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeArticle();
        }

    });


    // ==================================
    // NEWSLETTER DEMO
    // ==================================

    const newsletterForm =
        document.getElementById("newsletterForm");

    const newsletterEmail =
        document.getElementById("newsletterEmail");

    const formMessage =
        document.getElementById("formMessage");


    newsletterForm?.addEventListener("submit", event => {

        event.preventDefault();

        const email = newsletterEmail.value.trim();

        if (!email) {
            formMessage.textContent =
                "Please enter your email address.";
            return;
        }

        formMessage.textContent =
            "Thanks for your interest! This is a front-end demo; no subscription was sent.";

        newsletterForm.reset();

    });


    // ==================================
    // LIQUID MOUSE-FOLLOW EFFECT
    // ==================================

    const cards = document.querySelectorAll(
        ".article-card, .category-card, .featured-article"
    );

    cards.forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

        });

    });


    // ==================================
    // SCROLL REVEAL ANIMATIONS
    // ==================================

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // ==================================
    // INITIALISE
    // ==================================

    filterArticles();

});
