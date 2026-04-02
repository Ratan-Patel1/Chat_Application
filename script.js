function sendMessage() {
    let input = document.getElementById("messageInput");
    let message = input.value.trim();

    if (message === "") return;

    addMessage(message, "sent");

    // Fake reply (for demo)
    setTimeout(() => {
        addMessage("Reply: " + message, "received");
    }, 1000);

    input.value = "";
}

function addMessage(text, type) {
    let chatBox = document.getElementById("chatBox");

    let msgDiv = document.createElement("div");
    msgDiv.classList.add("message", type);
    msgDiv.innerText = text;

    chatBox.appendChild(msgDiv);

    // Auto scroll
    chatBox.scrollTop = chatBox.scrollHeight;
}