import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, set, push, onValue, remove, update } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// KONFIGURASI FIREBASE (Ganti dengan punyamu!)
const firebaseConfig = {
  apiKey: "AIzaSyCacOshUJYK9DgKbD78kubTqa2n9UWCzgk",
  authDomain: "aplikasi-todolist-ace02.firebaseapp.com",
  databaseURL: "https://aplikasi-todolist-ace02-default-rtdb.firebaseio.com",
  projectId: "aplikasi-todolist-ace02",
  storageBucket: "aplikasi-todolist-ace02.appspot.com",
  messagingSenderId: "576147104028",
  appId: "1:576147104028:web:fd563d314aebea0f791ad9"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const dbRef = ref(db, 'todos');

// DOM Elements
const input = document.getElementById('taskInput');
const btnSimpan = document.getElementById('btnSimpan');
const taskList = document.getElementById('taskList');

// --- 1. CREATE ---
btnSimpan.addEventListener('click', () => {
    console.log("Tombol Simpan sudah diklik!"); // Tambahkan ini
    const text = input.value;
    
    if (text === "") {
        alert("Tulis sesuatu!");
        return;
    }

    const newRef = push(dbRef);
    set(newRef, { task: text })
        .then(() => console.log("Data BERHASIL masuk ke Firebase!"))
        .catch((err) => console.log("Gagal ke Firebase: " + err));
        
    input.value = "";
});

// --- 2. READ ---
onValue(dbRef, (snapshot) => {
    taskList.innerHTML = "";
    snapshot.forEach((child) => {
        const id = child.key;
        const data = child.val();

        const li = document.createElement('li');
        li.innerHTML = `
            <span>${data.task}</span>
            <div class="action-btns">
                <button class="btn-edit" id="edit-${id}">Edit</button>
                <button class="btn-hapus" id="hapus-${id}">Hapus</button>
            </div>
        `;
        taskList.appendChild(li);

        // Tambah event listener untuk Hapus (DELETE)
        document.getElementById(`hapus-${id}`).onclick = () => {
            if(confirm("Hapus tugas ini?")) remove(ref(db, 'todos/' + id));
        };

        // Tambah event listener untuk Edit (UPDATE)
        document.getElementById(`edit-${id}`).onclick = () => {
            const newText = prompt("Ubah tugas:", data.task);
            if (newText) update(ref(db, 'todos/' + id), { task: newText });
        };
    });
});