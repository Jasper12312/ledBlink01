// --- PASTE YOUR FIREBASE CONFIG HERE AGAIN ---
const firebaseConfig = {
  apiKey: "AIzaSyC-Fh1-TIdGDQnEaZ_c-2jp5YQl_D01DAE",
  authDomain: "prototype-01-52c5c.firebaseapp.com",
  projectId: "prototype-01-52c5c",
  storageBucket: "prototype-01-52c5c.firebasestorage.app",
  messagingSenderId: "279626609086",
  appId: "1:279626609086:web:e80213f464bd0f915349ef"
};

// Initialize Firebase for the Dashboard
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// THE BOUNCER: Check if user is logged in
firebase.auth().onAuthStateChanged((user) => {
    if (!user) {
        console.log("No user found! Redirecting to login.");
        window.location.href = "index.html"; 
    } else {
        console.log("User verified: " + user.email);
    }
});

function logout() {
    firebase.auth().signOut().then(() => {
        window.location.href = "index.html";
    });
}

// --- REPLACE THESE WITH YOUR HIVEMQ CLOUD DETAILS ---
const broker = "3ec850cdc45c48a797465a02448e6aba.s1.eu.hivemq.cloud"; 
const port = 8884; 
const mqttUser = "espBTN";
const mqttPass = "Espbtn01";
const topic = "esp32/led/control"; 

const clientID = "web_" + Math.random().toString(16).substr(2, 8);
const client = new Paho.MQTT.Client(broker, port, clientID);

// Connect to HiveMQ
client.connect({
    useSSL: true,
    userName: mqttUser,
    password: mqttPass,
    onSuccess: function() {
        document.getElementById("status").innerText = "Status: Connected Securely!";
        document.getElementById("status").style.color = "green";
    },
    onFailure: function(message) {
        document.getElementById("status").innerText = "Status: Connection failed.";
        document.getElementById("status").style.color = "red";
        console.log("MQTT Error: " + message.errorMessage);
    }
});

// Function to send commands
function sendCommand(command) {
    if (client.isConnected()) {
        const message = new Paho.MQTT.Message(command);
        message.destinationName = topic;
        client.send(message);
        console.log("Sent: " + command);
    } else {
        alert("Not connected to MQTT broker yet!");
    }
}