function toggleMusic() {
  const music = document.getElementById("music");
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

function sendMessage() {
  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");

  const msg = input.value.trim();
  if (msg === "") return;

  chatBox.innerHTML += `<p><b>You:</b> ${msg}</p>`;

  let reply = "Thanks for your message 😊";

  const text = msg.toLowerCase();

  if (text.includes("hi") || text.includes("hello")) {
    reply = "Hello! Welcome to Maahid Hasan's website 👋";
  } else if (text.includes("instagram")) {
    reply = "Follow me: @maahid__hasan__67";
  } else if (text.includes("whatsapp")) {
    reply = "WhatsApp: +91 8011516465";
  }

  setTimeout(() => {
    chatBox.innerHTML += `<p><b>Bot:</b> ${reply}</p>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 500);

  input.value = "";
}
