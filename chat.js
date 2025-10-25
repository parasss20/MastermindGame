document.addEventListener("DOMContentLoaded", function() {
    const chatBox = document.querySelector(".chat-box");
    const userMessageInput = document.getElementById("userMessage");
    const sendMessageBtn = document.getElementById("sendMessage");

    // sendMessageBtn.addEventListener("click", function() {
    //     const userMessage = userMessageInput.value.trim();
    //     if (userMessage !== "") {
    //         appendMessage("sent", userMessage);
    //         userMessageInput.value = ""; // Clear input field after sending
    //         setTimeout(handleResponse, 1000); // Simulate server response after 1 second
    //     }
    // });

    sendMessageBtn.addEventListener("click", sendMessage);
    userMessageInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });

    function sendMessage() {
        const userMessage = userMessageInput.value.trim();
        if (userMessage !== "") {
            appendMessage("sent", userMessage);
            userMessageInput.value = ""; // Clear input field after sending
            setTimeout(handleResponse, 1000); // Simulate server response after 1 second
        }
    }
    function handleResponse() {
        const responses = [
            "",
            "MASTERMIND is the guessing game!",
            "Do you have any questions about our gaming services?",
            "Feel free to ask anything about gaming, I'm here to help!",
            "They offer a fun and interactive experience!",
            "It motivates players to continue playing and mastering the game."
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        appendMessage("received", randomResponse);
    }

    function appendMessage(type, message) {
        const messageElement = document.createElement("div");
        messageElement.classList.add("chat-message", type === "received" ? "received" : "sent");
        messageElement.innerHTML = `<p>${message}</p>`;
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight; // Scroll to bottom
    }
});
