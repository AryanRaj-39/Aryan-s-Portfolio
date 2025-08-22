
    import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
    import { getDatabase, ref, push, set, onValue } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";

    const firebaseConfig = {
      apiKey: "AIzaSyBP7YEgJsvvBvuNgZzCzI_kYswdkRb-Bvc",
      authDomain: "contact-me-743d2.firebaseapp.com",
      databaseURL: "https://contact-me-743d2-default-rtdb.asia-southeast1.firebasedatabase.app",
      projectId: "contact-me-743d2",
      storageBucket: "contact-me-743d2.firebasestorage.app",
      messagingSenderId: "128510662680",
      appId: "1:128510662680:web:0dd10bead8540969f48b6d"
    };

    const app = initializeApp(firebaseConfig);
    const db = getDatabase(app);

    // Contact form
    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const message = document.getElementById("message").value;

      const messagesRef = ref(db, "messages");
      const newMessage = push(messagesRef);

      set(newMessage, {
        name: name,
        message: message,
        timestamp: new Date().toISOString()
      }).then(() => {
        document.getElementById("successMsg").style.display = "block";
        document.getElementById("contactForm").reset();
        setTimeout(() => document.getElementById("successMsg").style.display = "none", 3000);
      });
    });

    // Admin login
    window.adminLogin = function () {
      const password = document.getElementById("adminPass").value;
      if (password === "Aryan123") {   // <-- set your secret password here
        document.getElementById("adminSection").style.display = "none";
        document.getElementById("messagesSection").style.display = "block";

        // Load messages
        const messagesRef = ref(db, "messages");
        onValue(messagesRef, (snapshot) => {
          const messagesList = document.getElementById("messagesList");
          messagesList.innerHTML = "";
          snapshot.forEach((child) => {
            const msg = child.val();
            const div = document.createElement("div");
            div.classList.add("message-box");
            div.innerHTML = `<b>${msg.name}</b>: ${msg.message} <br><small>${msg.timestamp}</small>`;
            messagesList.appendChild(div);
          });
        });
      } else {
        document.getElementById("loginError").style.display = "block";
        setTimeout(() => document.getElementById("loginError").style.display = "none", 2000);
      }
    };
  