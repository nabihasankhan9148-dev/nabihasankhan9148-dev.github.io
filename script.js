// कार्ट में सामान गिनने के लिए एक वेरिएबल (शुरुआत में 0 सामान)
let cartCount = 0;

// 1. जब कोई प्रोडक्ट के 'Buy Now' बटन पर क्लिक करेगा
function orderNow() {
    // कार्ट में एक सामान जोड़ो
    cartCount = cartCount + 1;
    
    // स्क्रीन पर लिखे हुए काउंटर को बदल दो
    document.getElementById("cart-counter").innerText = "Shopping Cart: " + cartCount + " items";
    
    // सुंदर सा मैसेज दिखाओ
    alert("Item added to your cart successfully!");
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

// 3. डार्क/लाइट मोड बदलने का कोड
function toggleMode() {
    document.body.classList.toggle("light-theme");
    let btn = document.getElementById("modeBtn");
    if (document.body.classList.contains("light-theme")) {
        btn.innerText = "Dark Mode 🌙";
    } else {
        btn.innerText = "Light Mode ☀️";
    }
}
