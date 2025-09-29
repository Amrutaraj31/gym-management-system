import { db } from "./firebase-config.js";
import { addDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";

const notificationsCol = collection(db, "notifications");

if (location.pathname.endsWith("admin.html")) {
  const notifyForm = document.getElementById("notifyForm");
  const status = document.getElementById("notificationStatus");

  notifyForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("notify_msg").value.trim();
    const immediate = document.getElementById("notify_immediate").checked;

    await addDoc(notificationsCol, {
      message: msg,
      createdAt: new Date().toISOString(),
      sent: immediate
    });

    status.textContent = "Notification stored and " + (immediate ? "sent." : "scheduled.");
    notifyForm.reset();
  });
}

