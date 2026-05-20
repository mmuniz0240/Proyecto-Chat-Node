document.addEventListener("DOMContentLoaded", () => {
  /*Prueba con mi pc
  const socket = io("http://10.200.242.202:2000");
  */
  const socket = io("http://localhost:2000");
  const { username, channelId } = document.body.dataset;

  const messagesArea = document.querySelector(".messages-area");
  const formSend = document.querySelector(".input-area");
  const input = document.querySelector(".chat-input");
  const backButton = document.querySelector(".back-btn");

  function formatTime(ts) {
    var date = new Date(ts);
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    //.padStart(2, "0") agrega un 0 al inicio si solo tiene un digito
  }

  function appendMessage(msg) {
    const isMe = msg.username === username;
    const userClass = isMe ? "user2" : "user1";
    const nameShown = isMe ? "Tú" : msg.username;

    const div = document.createElement("div");
    div.className = `message ${userClass}`;
    div.innerHTML = `
      <div class="meta">
        <span class="name">${nameShown}</span>
        <span class="time">${formatTime(msg.Timestamp)}</span>
      </div>
      <div class="bubble">${msg.message}</div>
    `;

    messagesArea.appendChild(div);
    div.scrollIntoView({ behavior: "smooth" });
  }

  async function loadMessages() {
    try {
      const res = await fetch(`/api/messages?channelId=${channelId}`, {
        method: "GET"
      });
      const data = await res.json();
      if (data && data.error) {
        alert(String(data.error));
        return;
      }
      data.forEach(m => appendMessage(m));
    } catch (err) {
      console.error("Error cargando mensajes:", err);
      alert(String(data.error));
    }
  }

  socket.on("connect", () => {
    console.log("Socket connected:", socket.id);
    socket.emit("joinRoom", channelId);
  });

  socket.on("newMessage", (msg) => {
    appendMessage(msg);
  });

  socket.on("disconnect", (reason) => {
    console.log("Socket disconnected:", reason);
  });

  socket.on("connect_error", (err) => {
    console.error("Socket connect_error:", err);
  });

  formSend.addEventListener("submit", async (e) => {
    e.preventDefault();

    const text = input.value.trim();
    if (!text) return;

    input.value = "";
    input.focus();

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          "channelId": channelId,
          "username" : username,
          "message" : text,
          "Timestamp" : Date.now(),
          "Type" : "user"
        })
      });

      const saved = await res.json();

      if (saved.error) {
        alert("Error guardando mensaje: " + String(saved.error));
        return;
      }

      socket.emit("messageSend", {
        channelId,
        username,
        message: saved.message,
        Timestamp: saved.Timestamp,
        Type: saved.Type
      });

      appendMessage({
        username,
        message: saved.message,
        Timestamp: saved.Timestamp,
        Type: saved.Type
      });

    } catch (err) {
      console.error("Error al enviar mensaje:", err);
      alert("Error al enviar mensaje. Mira consola.");
    }
  });

  if (backButton) {
    backButton.addEventListener("click", () => {
      socket.emit("leaveRoom", channelId);
    });
  }

  loadMessages();
});