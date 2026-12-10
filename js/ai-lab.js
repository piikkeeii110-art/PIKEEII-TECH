
/* =========================================
   PIKEEII-TECH | AI LAB JAVASCRIPT
========================================= */


// =========================================
// MOBILE NAVIGATION
// =========================================

const aiNavToggle = document.getElementById("aiNavToggle");
const aiNavLinks = document.getElementById("aiNavLinks");

if (aiNavToggle && aiNavLinks) {
    aiNavToggle.addEventListener("click", () => {
        const isOpen = aiNavLinks.classList.toggle("open");

        aiNavToggle.setAttribute("aria-expanded", isOpen);
    });

    aiNavLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            aiNavLinks.classList.remove("open");
            aiNavToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", event => {
        if (
            !aiNavToggle.contains(event.target) &&
            !aiNavLinks.contains(event.target)
        ) {
            aiNavLinks.classList.remove("open");
            aiNavToggle.setAttribute("aria-expanded", "false");
        }
    });
}


// =========================================
// LIQUID MOUSE EFFECT
// =========================================

const glowCards = document.querySelectorAll(
    ".ai-domain-card, .experiment-card, .resource-card"
);

glowCards.forEach(card => {
    card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    });
});


// =========================================
// SCROLL REVEAL
// =========================================

const revealItems = document.querySelectorAll(".reveal");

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

    revealItems.forEach(item => {
        item.style.animation = "none";
        revealObserver.observe(item);
    });

} else {
    revealItems.forEach(item => {
        item.classList.add("visible");
    });
}


// =========================================
// LOCAL AI CHATBOT DEMONSTRATION
// =========================================

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");
const promptChips = document.querySelectorAll(".prompt-chip");


// Add messages safely using textContent.

function addMessage(message, sender) {
    const messageWrapper = document.createElement("div");
    messageWrapper.className = `message ${sender}-message`;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = sender === "assistant" ? "AI" : "YOU";

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.textContent = message;

    messageWrapper.appendChild(avatar);
    messageWrapper.appendChild(bubble);

    chatMessages.appendChild(messageWrapper);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// Simple demonstration response engine.
// This is not a real AI model.

function getDemoResponse(message) {
    const text = message.toLowerCase();

    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey")
    ) {
        return "Hello! Welcome to the PIKEEII-TECH AI Lab. What technology would you like to explore today?";
    }

    if (
        text.includes("what is ai") ||
        text.includes("artificial intelligence")
    ) {
        return "Artificial Intelligence (AI) is a field of computing focused on building systems that perform tasks associated with human intelligence, such as understanding language, recognizing patterns and making predictions.";
    }

    if (
        text.includes("machine learning") ||
        text.includes("what is ml")
    ) {
        return "Machine learning is a branch of AI where computer systems learn patterns from data and use those patterns to make predictions or decisions. For example, a system can learn to identify spam emails from previously labelled examples.";
    }

    if (
        text.includes("computer vision") ||
        text.includes("image recognition")
    ) {
        return "Computer vision helps computers interpret visual information such as images and videos. Common applications include object detection, image classification, quality inspection and visual navigation.";
    }

    if (
        text.includes("chatbot") ||
        text.includes("chat bots")
    ) {
        return "A chatbot is software that communicates with users through text or voice. Some chatbots follow predefined rules, while AI-powered chatbots use language models to understand and generate responses.";
    }

    if (
        text.includes("automation") ||
        text.includes("automate")
    ) {
        return "AI automation combines artificial intelligence with workflows. For example, a business system could classify incoming requests, extract information from documents and help route tasks to the right department.";
    }

    if (
        text.includes("image generation") ||
        text.includes("generate images")
    ) {
        return "AI image generation uses trained models to create or transform images from instructions, reference images or other inputs. It can support design, illustration, concept art and creative workflows.";
    }

    if (
        text.includes("nexus") ||
        text.includes("personal assistant")
    ) {
        return "NEXUS AI is an experimental personal assistant concept in the PIKEEII-TECH project space. Its exploration includes conversational interaction, voice assistance, software integration and connected hardware.";
    }

    if (
        text.includes("javascript") ||
        text.includes("programming")
    ) {
        return "JavaScript is a programming language commonly used to create interactive websites and applications. It can also run on servers using Node.js. It is useful for connecting interfaces, APIs and backend services.";
    }

    if (
        text.includes("website") ||
        text.includes("pikeeii")
    ) {
        return "PIKEEII-TECH is a digital technology platform focused on software development, business solutions, AI experiments, developer resources and digital innovation.";
    }

    if (
        text.includes("help") ||
        text.includes("what can you do")
    ) {
        return "I can demonstrate basic responses about AI, machine learning, computer vision, chatbots, automation, image generation, programming and PIKEEII-TECH. This is a limited local demonstration.";
    }

    return "Interesting question! This demonstration chatbot has a limited collection of predefined responses. A future version could connect to a real AI model through a secure backend.";
}


// =========================================
// CHAT PROCESSING
// =========================================

function sendChatMessage(message) {
    const cleanMessage = message.trim();

    if (!cleanMessage) return;

    addMessage(cleanMessage, "user");

    chatInput.value = "";
    chatInput.disabled = true;

    const typing = document.createElement("div");
    typing.className = "typing-indicator";
    typing.textContent = "AI demonstration is preparing a response...";

    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Small delay to simulate a conversational interface.
    setTimeout(() => {
        typing.remove();

        const response = getDemoResponse(cleanMessage);

        addMessage(response, "assistant");

        chatInput.disabled = false;
        chatInput.focus();

    }, 650);
}


// Submit message.

chatForm.addEventListener("submit", event => {
    event.preventDefault();

    sendChatMessage(chatInput.value);
});


// Suggested prompts.

promptChips.forEach(chip => {
    chip.addEventListener("click", () => {
        sendChatMessage(chip.dataset.prompt);
    });
});


// =========================================
// KEYBOARD ACCESSIBILITY
// =========================================

chatInput.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        chatForm.requestSubmit();
    }
});
