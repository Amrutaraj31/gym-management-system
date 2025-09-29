// // members.js
// import { db } from "./firebase-config.js";
// import { collection, addDoc, getDocs, doc, deleteDoc, updateDoc, query, where } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";
// import { auth } from "./firebase-config.js";
// import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-auth.js";
// import { downloadCSV } from "./utils.js";

// const membersCol = collection(db, "members");
// const billsCol = collection(db, "bills");

// // Only run admin UI code when admin.html is open
// if (location.pathname.endsWith("admin.html")) {
//   const memberForm = document.getElementById("memberForm");
//   const membersList = document.getElementById("membersList");
//   const billMemberSelect = document.getElementById("bill_member");

//   // Add member
//   memberForm?.addEventListener("submit", async (e) => {
//     e.preventDefault();
//     const name = document.getElementById("m_name").value.trim();
//     const email = document.getElementById("m_email").value.trim();
//     const pkg = document.getElementById("m_package").value;

//     await addDoc(membersCol, {
//       name, email, package: pkg, createdAt: new Date().toISOString()
//     });
//     memberForm.reset();
//     loadMembers();
//   });

//   // Load members and render
// //  export 
//  async function loadMembers() {
//     const snap = await getDocs(membersCol);
//     membersList.innerHTML = "";
//     billMemberSelect.innerHTML = "<option value=''>Select member</option>";
//     snap.forEach(docSnap => {
//       const m = { id: docSnap.id, ...docSnap.data() };
//       const el = document.createElement("div");
//       el.className = "memberItem";
//       el.innerHTML = `<strong>${m.name}</strong> (${m.email}) <button data-id="${m.id}" class="btn ghost small deleteMember">Delete</button>`;
//       membersList.appendChild(el);

//       const opt = document.createElement("option");
//       opt.value = m.id;
//       opt.textContent = m.name + " (" + m.email + ")";
//       billMemberSelect.appendChild(opt);
//     });
//   }

//   // Delete handler (event delegation)
//   membersList?.addEventListener("click", async (e) => {
//     if (e.target.classList.contains("deleteMember")) {
//       const id = e.target.dataset.id;
//       if (confirm("Delete this member?")) {
//         await deleteDoc(doc(db, "members", id));
//         await loadMembers();
//       }
//     }
//   });

//   // initial
//   loadMembers();
// }

// // Member page: show profile & bills for logged in member
// if (location.pathname.endsWith("member.html")) {
//   onAuthStateChanged(auth, async (user) => {
//     if (!user) {
//       location.href = "login.html";
//       return;
//     }
//     // try to find member record by email
//     const q = query(collection(db, "members"), where("email", "==", user.email));
//     const res = await getDocs(q);
//     const profileDiv = document.getElementById("memberProfile");
//     const billsDiv = document.getElementById("memberBills");
//     const notificationsDiv = document.getElementById("memberNotifications");

//     if (res.empty) {
//       profileDiv.innerHTML = `<p>No member profile found for ${user.email}. Contact admin.</p>`;
//     } else {
//       const mdoc = res.docs[0];
//       const m = { id: mdoc.id, ...mdoc.data() };
//       profileDiv.innerHTML = `<p><strong>${m.name}</strong><br/>Email: ${m.email}<br/>Package: ${m.package}</p>`;
//       // load bills for member
//       const bq = query(collection(db, "bills"), where("memberId", "==", m.id));
//       const bs = await getDocs(bq);
//       billsDiv.innerHTML = bs.docs.map(d => {
//         const b = d.data();
//         return `<div class="billItem"><strong>Amount:</strong> ${b.amount} | <strong>Date:</strong> ${b.createdAt}</div>`;
//       }).join("") || "<p>No bills yet.</p>";
//       // simple notifications load
//       const ns = await getDocs(collection(db, "notifications"));
//       notificationsDiv.innerHTML = ns.docs.map(n => `<div class="note">${n.data().message}</div>`).join("") || "<p>No notifications.</p>";
//     }
//   });
// }





// js/members.js
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";
import { app } from "./firebase-config.js";

const auth = getAuth(app);
const db = getFirestore(app);

export function initAdmin() {
  const memberForm = document.getElementById("memberForm");
  const membersList = document.getElementById("membersList");

  memberForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("m_name").value;
    const email = document.getElementById("m_email").value;
    const packageVal = document.getElementById("m_package").value;

    try {
      // Step 1: Create login credentials (default password = "123456")
      const cred = await createUserWithEmailAndPassword(auth, email, "123456");

      // Step 2: Save member profile in Firestore
      await addDoc(collection(db, "members"), {
        uid: cred.user.uid,
        name,
        email,
        package: packageVal,
        createdAt: new Date()
      });

      alert(`✅ Member ${name} added. Default password: 123456`);

      loadMembers(); // refresh member list
      memberForm.reset();
    } catch (err) {
      alert("❌ Error adding member: " + err.message);
    }
  });

  loadMembers();

  async function loadMembers() {
    membersList.innerHTML = "";
    const snapshot = await getDocs(collection(db, "members"));
    snapshot.forEach(doc => {
      const m = doc.data();
      membersList.innerHTML += `<p>${m.name} - ${m.email} (${m.package})</p>`;
    });
  }
}
