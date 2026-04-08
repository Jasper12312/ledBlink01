// --- PASTE YOUR FIREBASE CONFIG HERE ---
const firebaseConfig = {
  apiKey: "AIzaSyC-Fh1-TIdGDQnEaZ_c-2jp5YQl_D01DAE",
  authDomain: "prototype-01-52c5c.firebaseapp.com",
  projectId: "prototype-01-52c5c",
  storageBucket: "prototype-01-52c5c.firebasestorage.app",
  messagingSenderId: "279626609086",
  appId: "1:279626609086:web:e80213f464bd0f915349ef"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

function register() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("error-msg");

    auth.createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            window.location.href = "dashboard.html";
        })
        .catch((error) => {
            errorMsg.innerText = error.message;
        });
}

function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("error-msg");

    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            window.location.href = "dashboard.html";
        })
        .catch((error) => {
            errorMsg.innerText = "Invalid credentials. Try again.";
        });
}