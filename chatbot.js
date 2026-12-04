const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotWindow = document.getElementById("chatbot-window");
const chatbotClose = document.getElementById("chatbot-close");
const chatbotReset = document.getElementById("chatbot-reset");

const chatbotForm = document.getElementById("chatbot-form");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotSend = document.getElementById("chatbot-send");
const chatbotStatus = document.getElementById("chatbot-status");

const API_URL = "https://tirthesh1843-portfolio-chatbot.portfolio-chatbot.workers.dev/api/chat";

let conversationHistory = [];

const welcomeMessage =
    "Hi! 👋 I'm Tirthesh's AI portfolio assistant. Ask me about his QA experience, projects, skills or professional background.";


// Add a chat message safely
function addMessage(message, sender) {
    const element = document.createElement("div");

    element.className =
        sender === "user" ? "user-message" : "bot-message";

    element.textContent = message;

    chatbotMessages.appendChild(element);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    return element;
}


// Create animated typing indicator
function showTypingIndicator() {
    const indicator = document.createElement("div");

    indicator.className = "typing-indicator";
    indicator.id = "typing-indicator";

    for (let i = 0; i < 3; i++) {
        const dot = document.createElement("span");
        indicator.appendChild(dot);
    }

    chatbotMessages.appendChild(indicator);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    return indicator;
}


// Open chatbot
chatbotToggle.addEventListener("click", () => {
    chatbotWindow.classList.add("active");
    chatbotInput.focus();
});


// Close chatbot
chatbotClose.addEventListener("click", () => {
    chatbotWindow.classList.remove("active");
});


// Reset conversation
chatbotReset.addEventListener("click", () => {
    conversationHistory = [];

    chatbotMessages.replaceChildren();

    addMessage(welcomeMessage, "bot");

    chatbotStatus.textContent = "";
    chatbotInput.value = "";
    chatbotInput.focus();
});


// Send message to AI
async function sendMessage(message) {

    message = message.trim();

    if (!message || chatbotSend.disabled) {
        return;
    }

    addMessage(message, "user");

    chatbotInput.value = "";
    chatbotSend.disabled = true;
    chatbotStatus.textContent = "AI is thinking...";

    const typingIndicator = showTypingIndicator();

    try {

        const response = await fetch(API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                history: conversationHistory
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed.");
        }

        typingIndicator.remove();

        addMessage(data.reply, "bot");

        // Save successful conversation
        conversationHistory.push(
            { role: "user", content: message },
            { role: "assistant", content: data.reply }
        );

        // Retain the last 8 messages
        conversationHistory = conversationHistory.slice(-8);

        chatbotStatus.textContent = "";

    } catch (error) {

        typingIndicator.remove();

        addMessage(
            "Sorry, I couldn't connect to the AI assistant. Please try again.",
            "bot"
        );

        chatbotStatus.textContent = error.message;

    } finally {

        chatbotSend.disabled = false;
        chatbotInput.focus();

        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
}


// Handle form submission
chatbotForm.addEventListener("submit", (event) => {

    event.preventDefault();

    sendMessage(chatbotInput.value);

});


// Suggested questions
document.querySelectorAll(".chat-suggestion").forEach(button => {

    button.addEventListener("click", () => {

        sendMessage(button.textContent);

    });

});

