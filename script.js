import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";
  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCiLj3iA6FFfPYKZ8n7tnSaiXIjkuRXlcg",
    authDomain: "student-teacher-booking-bfb1d.firebaseapp.com",
    projectId: "student-teacher-booking-bfb1d",
    storageBucket: "student-teacher-booking-bfb1d.firebasestorage.app",
    messagingSenderId: "807919224844",
    appId: "1:807919224844:web:7010e2f930991d54a30629"
  };

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 🔹 Button click
document.getElementById("bookBtn").addEventListener("click", bookAppointment);

// 🔹 Book appointment function
async function bookAppointment() {
  const student = document.getElementById("student").value;
  const teacher = document.getElementById("teacher").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  if (!student || !teacher || !date || !time) {
    alert("Please fill all fields");
    return;
  }

  try {
    await addDoc(collection(db, "appointments"), {
      studentName: student,
      teacherName: teacher,
      date: date,
      time: time
    });

    alert("Appointment booked ✅");
  } catch (error) {
    console.error("Error:", error);
  }
}

// 🔹 Show appointments
onSnapshot(collection(db, "appointments"), (snapshot) => {
  const list = document.getElementById("appointmentList");
  list.innerHTML = "";

  snapshot.forEach((doc) => {
    const d = doc.data();
    const li = document.createElement("li");
    li.textContent =
      `${d.studentName} → ${d.teacherName} | ${d.date} at ${d.time}`;
    list.appendChild(li);
  });
});