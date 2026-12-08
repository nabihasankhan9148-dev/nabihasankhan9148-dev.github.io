// 1. Buy Now बटन का कोड
function orderNow() {
    alert("Awesome! Your order has been booked successfully.");
}

// 2. सेंड मैसेज बटन का कोड
function submitForm() {
    let name = document.getElementById("userName").value;
    if (name === "") {
        alert("Please enter your name first!");
    } else {
        alert("Thank you " + name + "! Your message has reached Khateeb Bhai.");
    }
}

// 3. 🔥 डार्क/लाइट मोड बदलने का असली जादुई कोड
function toggleMode() {
    // यह लाइन पूरे पेज पर लाइट-थीम क्लास को ऑन या ऑफ करेगी
    document.body.classList.toggle("light-theme");
    
    let btn = document.getElementById("modeBtn");
    
    // अगर पेज पर लाइट थीम ऑन है, तो बटन का नाम बदल दो
    if (document.body.classList.contains("light-theme")) {
        btn.innerText = "Dark Mode 🌙";
    } else {
        btn.innerText = "Light Mode ☀️";
    }
}
