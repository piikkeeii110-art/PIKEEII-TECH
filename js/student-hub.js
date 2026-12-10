
/* =========================================
   PIKEEII-TECH | STUDENT HUB JAVASCRIPT
========================================= */


// =========================================
// 1. MOBILE NAVIGATION
// =========================================

const hubMenuToggle = document.getElementById("hubMenuToggle");
const hubNavLinks = document.getElementById("hubNavLinks");

if (hubMenuToggle && hubNavLinks) {

    hubMenuToggle.addEventListener("click", () => {

        const isOpen = hubNavLinks.classList.toggle("open");

        hubMenuToggle.setAttribute("aria-expanded", isOpen);

    });

    hubNavLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            hubNavLinks.classList.remove("open");

            hubMenuToggle.setAttribute("aria-expanded", "false");

        });

    });

    document.addEventListener("click", event => {

        if (
            !hubMenuToggle.contains(event.target) &&
            !hubNavLinks.contains(event.target)
        ) {

            hubNavLinks.classList.remove("open");

            hubMenuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


// =========================================
// 2. LIQUID MOUSE EFFECT
// =========================================

const liquidCards = document.querySelectorAll(
    ".learning-path-card, .tutorial-card, .revision-card, .student-project-card, .hub-resource-card"
);

liquidCards.forEach(card => {

    card.addEventListener("pointermove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

    });

});


// =========================================
// 3. SCROLL REVEAL ANIMATIONS
// =========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    const revealStyle = document.createElement("style");

    revealStyle.textContent = `
        .reveal {
            opacity: 0;
            transform: translateY(25px);
            transition: opacity .75s ease, transform .75s ease;
        }

        .reveal.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;

    document.head.appendChild(revealStyle);

    revealElements.forEach(element => {

        element.style.animation = "none";

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// =========================================
// 4. TUTORIAL CATEGORY FILTER
// =========================================

const filterButtons = document.querySelectorAll(
    ".tutorial-filter-btn"
);

const tutorialCards = document.querySelectorAll(
    ".tutorial-card"
);

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        // Update active button.

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");


        // Filter tutorial cards.

        tutorialCards.forEach(card => {

            const cardCategory = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                cardCategory === selectedCategory;

            card.classList.toggle("hidden", !shouldShow);

        });

    });

});


// =========================================
// 5. PROGRAMMING EXERCISE DATABASE
// =========================================

const exercises = {

    html: {

        title: "HTML Basics",

        question: "Which HTML element is used to create the largest heading?",

        options: [
            { value: "a", text: "<head>" },
            { value: "b", text: "<h1>" },
            { value: "c", text: "<title>" },
            { value: "d", text: "<p>" }
        ],

        answer: "b",

        explanation:
            "Correct! The <h1> element represents the highest-level heading in an HTML document."

    },


    css: {

        title: "CSS Basics",

        question: "Which CSS property changes the text colour?",

        options: [
            { value: "a", text: "background" },
            { value: "b", text: "font-size" },
            { value: "c", text: "color" },
            { value: "d", text: "text-style" }
        ],

        answer: "c",

        explanation:
            "Correct! The color property controls the foreground colour of text."

    },


    javascript: {

        title: "JavaScript Basics",

        question: "Which keyword can declare a block-scoped variable that can be reassigned?",

        options: [
            { value: "a", text: "let" },
            { value: "b", text: "const" },
            { value: "c", text: "static" },
            { value: "d", text: "define" }
        ],

        answer: "a",

        explanation:
            "Correct! let declares a block-scoped variable whose value can be reassigned."

    },


    sql: {

        title: "SQL Basics",

        question: "Which SQL command retrieves records from a database table?",

        options: [
            { value: "a", text: "INSERT" },
            { value: "b", text: "DELETE" },
            { value: "c", text: "UPDATE" },
            { value: "d", text: "SELECT" }
        ],

        answer: "d",

        explanation:
            "Correct! SELECT is used to retrieve data from one or more database tables."

    }

};


// =========================================
// 6. EXERCISE ELEMENTS
// =========================================

const exerciseTitle = document.getElementById("exerciseTitle");

const exerciseQuestion = document.getElementById("exerciseQuestion");

const exerciseOptions = document.getElementById("exerciseOptions");

const exerciseFeedback = document.getElementById("exerciseFeedback");

const checkAnswerButton = document.getElementById("checkAnswer");

const nextQuestionButton = document.getElementById("nextQuestion");

const exerciseButtons = document.querySelectorAll(".exercise-option");

let currentExercise = "html";

let answerChecked = false;


// =========================================
// 7. LOAD EXERCISE
// =========================================

function loadExercise(exerciseName) {

    const exercise = exercises[exerciseName];

    if (!exercise) return;

    currentExercise = exerciseName;

    answerChecked = false;

    exerciseTitle.textContent = exercise.title;

    exerciseQuestion.textContent = exercise.question;

    exerciseFeedback.textContent =
        "Select an answer and check your knowledge.";

    exerciseFeedback.className = "exercise-feedback";


    // Update exercise navigation.

    exerciseButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.exercise === exerciseName
        );

    });


    // Build answer options.

    exerciseOptions.replaceChildren();

    exercise.options.forEach((option, index) => {

        const label = document.createElement("label");

        label.className = "answer-option";

        const input = document.createElement("input");

        input.type = "radio";

        input.name = "exerciseAnswer";

        input.value = option.value;

        const letter = document.createElement("span");

        letter.textContent = String.fromCharCode(65 + index) + ".";

        const answerText = document.createElement("code");

        answerText.textContent = option.text;

        label.append(input, letter, answerText);

        exerciseOptions.appendChild(label);

    });

}


// =========================================
// 8. SELECT EXERCISE
// =========================================

exerciseButtons.forEach(button => {

    button.addEventListener("click", () => {

        loadExercise(button.dataset.exercise);

    });

});


// =========================================
// 9. CHECK ANSWER
// =========================================

checkAnswerButton.addEventListener("click", () => {

    if (answerChecked) {

        exerciseFeedback.textContent =
            "Choose another exercise to continue.";

        return;

    }

    const selectedOption = document.querySelector(
        'input[name="exerciseAnswer"]:checked'
    );

    if (!selectedOption) {

        exerciseFeedback.textContent =
            "Please select an answer before checking.";

        exerciseFeedback.className = "exercise-feedback incorrect";

        return;

    }

    const exercise = exercises[currentExercise];

    answerChecked = true;

    if (selectedOption.value === exercise.answer) {

        exerciseFeedback.textContent = exercise.explanation;

        exerciseFeedback.className =
            "exercise-feedback correct";

    } else {

        const correctOption = exercise.options.find(
            option => option.value === exercise.answer
        );

        exerciseFeedback.textContent =
            `Not quite. The correct answer is ${correctOption.text}. Try to understand why before moving on.`;

        exerciseFeedback.className =
            "exercise-feedback incorrect";

    }

});


// =========================================
// 10. NEXT EXERCISE
// =========================================

nextQuestionButton.addEventListener("click", () => {

    const exerciseOrder = [
        "html",
        "css",
        "javascript",
        "sql"
    ];

    const currentIndex = exerciseOrder.indexOf(currentExercise);

    const nextIndex = (currentIndex + 1) % exerciseOrder.length;

    loadExercise(exerciseOrder[nextIndex]);

});


// =========================================
// 11. INITIALIZE
// =========================================

loadExercise("html");
