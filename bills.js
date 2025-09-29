import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

/* ===========================
   ADMIN FUNCTIONS
=========================== */
export async function initAdmin() {
  const billForm = document.getElementById("billForm");
  const billsList = document.getElementById("billsList");
  const memberSelect = document.getElementById("bill_member");

  if (!billForm || !billsList || !memberSelect) return;

  await loadMembersForBills(memberSelect);

  billForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const memberEmail = memberSelect.value;
    const amount = document.getElementById("bill_amount").value;
    const date = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

    try {
      await addDoc(collection(db, "bills"), {
        memberEmail,
        amount,
        date
      });
      alert("✅ Bill created successfully!");
      billForm.reset();
      await loadAllBills(billsList);
    } catch (err) {
      console.error("Error creating bill:", err);
      alert("❌ Failed to create bill.");
    }
  });

  await loadAllBills(billsList);
}

async function loadAllBills(container) {
  container.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "bills"));
  if (querySnapshot.empty) {
    container.innerHTML = "<p>No bills found</p>";
    return;
  }

  let html = "<ul>";
  querySnapshot.forEach((doc) => {
    const bill = doc.data();
    html += `<li>${bill.memberEmail} - $${bill.amount} - ${bill.date}</li>`;
  });
  html += "</ul>";
  container.innerHTML = html;
}

async function loadMembersForBills(select) {
  const querySnapshot = await getDocs(collection(db, "members"));
  select.innerHTML = "";
  if (querySnapshot.empty) {
    select.innerHTML = "<option>No members found</option>";
    return;
  }

  querySnapshot.forEach((doc) => {
    const member = doc.data();
    const opt = document.createElement("option");
    opt.value = member.email;
    opt.textContent = member.name + " (" + member.email + ")";
    select.appendChild(opt);
  });
}

/* ===========================
   MEMBER FUNCTIONS
=========================== */
export async function loadMemberBills(userEmail) {
  const billsTable = document.getElementById("billsTable");
  if (!billsTable) return;

  billsTable.innerHTML = "";

  const q = query(collection(db, "bills"), where("memberEmail", "==", userEmail));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    billsTable.innerHTML = `<tr><td colspan="3">No bills found</td></tr>`;
    return;
  }

  querySnapshot.forEach((doc) => {
    const bill = doc.data();
    const row = `
      <tr>
        <td>${doc.id}</td>
        <td>$${bill.amount}</td>
        <td>${bill.date}</td>
      </tr>
    `;
    billsTable.innerHTML += row;
  });
}
