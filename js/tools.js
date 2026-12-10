
// =====================================
// PIKEEII-TECH - TOOLS PAGE JAVASCRIPT
// =====================================


// MOBILE NAVIGATION

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// TOOL SEARCH AND FILTERS

const searchInput = document.getElementById("toolSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const toolCards = document.querySelectorAll(".tool-card");
const noResults = document.getElementById("noResults");

let activeFilter = "all";

function filterTools() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    toolCards.forEach(card => {
        const category = card.dataset.category;
        const content = card.textContent.toLowerCase();

        const matchesCategory =
            activeFilter === "all" || category === activeFilter;

        const matchesSearch = content.includes(searchTerm);

        const shouldShow = matchesCategory && matchesSearch;

        card.hidden = !shouldShow;

        if (shouldShow) visibleCount++;
    });

    noResults.style.display = visibleCount === 0 ? "block" : "none";
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        activeFilter = button.dataset.filter;

        filterTools();
    });
});

searchInput.addEventListener("input", filterTools);


// TEXT FORMATTER

const textInput = document.getElementById("textInput");
const textCount = document.getElementById("textCount");

function updateTextCount() {
    const length = textInput.value.length;
    textCount.textContent = `${length} characters`;
}

textInput.addEventListener("input", updateTextCount);

document.querySelectorAll("[data-text-action]").forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.textAction;
        const text = textInput.value;

        switch (action) {
            case "upper":
                textInput.value = text.toUpperCase();
                break;

            case "lower":
                textInput.value = text.toLowerCase();
                break;

            case "title":
                textInput.value = text.toLowerCase().replace(
                    /\b\w/g,
                    letter => letter.toUpperCase()
                );
                break;

            case "clear":
                textInput.value = "";
                break;
        }

        updateTextCount();
    });
});


// COPY TEXT

document.getElementById("copyText").addEventListener("click", async () => {
    if (!textInput.value) {
        textCount.textContent = "Nothing to copy";
        return;
    }

    try {
        await navigator.clipboard.writeText(textInput.value);
        textCount.textContent = "Text copied!";
    } catch {
        textInput.select();
        textCount.textContent = "Select and copy manually";
    }
});


// JSON FORMATTER

const jsonInput = document.getElementById("jsonInput");
const jsonStatus = document.getElementById("jsonStatus");

document.getElementById("formatJson").addEventListener("click", () => {
    try {
        const data = JSON.parse(jsonInput.value);

        jsonInput.value = JSON.stringify(data, null, 4);
        jsonStatus.textContent = "Valid JSON - Formatted successfully";
        jsonStatus.style.color = "#5de0bd";
    } catch (error) {
        jsonStatus.textContent = "Invalid JSON: " + error.message;
        jsonStatus.style.color = "#ff8585";
    }
});

document.getElementById("minifyJson").addEventListener("click", () => {
    try {
        const data = JSON.parse(jsonInput.value);

        jsonInput.value = JSON.stringify(data);
        jsonStatus.textContent = "JSON minified successfully";
        jsonStatus.style.color = "#5de0bd";
    } catch (error) {
        jsonStatus.textContent = "Invalid JSON: " + error.message;
        jsonStatus.style.color = "#ff8585";
    }
});

document.getElementById("clearJson").addEventListener("click", () => {
    jsonInput.value = "";
    jsonStatus.textContent = "Ready for input";
    jsonStatus.style.color = "";
});

document.getElementById("copyJson").addEventListener("click", async () => {
    if (!jsonInput.value) {
        jsonStatus.textContent = "Nothing to copy";
        return;
    }

    try {
        await navigator.clipboard.writeText(jsonInput.value);
        jsonStatus.textContent = "JSON copied!";
    } catch {
        jsonInput.select();
        jsonStatus.textContent = "Select and copy manually";
    }
});


// BASIC CALCULATOR

const calcDisplay = document.getElementById("calcDisplay");
const calculatorButtons = document.querySelectorAll("[data-calc]");

let calcExpression = "";
let calcFinished = false;

function updateCalculator() {
    calcDisplay.value = calcExpression || "0";
}

function calculateExpression(expression) {
    // A small parser: supports +, -, *, / and decimal numbers.
    // It does not execute arbitrary JavaScript.

    const tokens = expression.match(/\d*\.?\d+|[+\-*/]/g);

    if (!tokens || tokens.join("") !== expression) {
        throw new Error("Invalid expression");
    }

    let position = 0;

    function parseNumber() {
        let sign = 1;

        if (tokens[position] === "-") {
            sign = -1;
            position++;
        } else if (tokens[position] === "+") {
            position++;
        }

        const token = tokens[position];

        if (!token || !/^\d*\.?\d+$/.test(token)) {
            throw new Error("Expected a number");
        }

        position++;
        return sign * Number(token);
    }

    function parseTerm() {
        let value = parseNumber();

        while (tokens[position] === "*" || tokens[position] === "/") {
            const operator = tokens[position++];
            const next = parseNumber();

            if (operator === "/" && next === 0) {
                throw new Error("Cannot divide by zero");
            }

            value = operator === "*" ? value * next : value / next;
        }

        return value;
    }

    function parseSum() {
        let value = parseTerm();

        while (tokens[position] === "+" || tokens[position] === "-") {
            const operator = tokens[position++];
            const next = parseTerm();

            value = operator === "+" ? value + next : value - next;
        }

        return value;
    }

    const result = parseSum();

    if (position !== tokens.length || !Number.isFinite(result)) {
        throw new Error("Invalid calculation");
    }

    return result;
}

calculatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.calc;
        const value = button.dataset.value;

        if (action === "clear") {
            calcExpression = "";
            calcFinished = false;
            updateCalculator();
            return;
        }

        if (action === "delete") {
            calcExpression = calcExpression.slice(0, -1);
            calcFinished = false;
            updateCalculator();
            return;
        }

        if (action === "number") {
            if (calcFinished) {
                calcExpression = "";
                calcFinished = false;
            }

            if (value === ".") {
                const currentNumber = calcExpression.split(/[+\-*/]/).pop();

                if (currentNumber.includes(".")) return;

                if (!currentNumber) calcExpression += "0";
            }

            calcExpression += value;
            updateCalculator();
            return;
        }

        if (action === "operator") {
            if (!calcExpression) {
                if (value === "-") calcExpression = "-";
                updateCalculator();
                return;
            }

            if (/[+\-*/]$/.test(calcExpression)) {
                calcExpression = calcExpression.slice(0, -1);
            }

            calcExpression += value;
            calcFinished = false;
            updateCalculator();
            return;
        }

        if (action === "equals") {
            try {
                const result = calculateExpression(calcExpression);

                calcExpression = String(
                    Number(result.toPrecision(12))
                );

                calcFinished = true;
                updateCalculator();
            } catch (error) {
                calcDisplay.value = error.message;
                calcExpression = "";
            }
        }
    });
});


// LIQUID MOUSE EFFECT

document.querySelectorAll(".tool-card").forEach(card => {
    card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    });
});


// SCROLL REVEAL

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

    revealElements.forEach(element => {
        element.style.animation = "none";
        revealObserver.observe(element);
    });

    // Reveal items as they enter the viewport.
    const style = document.createElement("style");
    style.textContent = `
        .reveal {
            opacity: 0;
            transform: translateY(22px);
            transition: opacity .7s ease, transform .7s ease;
        }

        .reveal.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}
