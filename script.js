// JavaScript interaction for the Conservation page
let messageButton = document.getElementById("messageButton");
let message = document.getElementById("message");

if (messageButton) {
    messageButton.addEventListener("click", function () {
        message.textContent = "Every small action counts. Be kind to nature! 🌍";
    });
}
