// शुरुआत में 0 सामान और 0 कुल बिल
let cartCount = 0;
let totalBill = 0;

// 1. जब कोई प्रोडक्ट के 'Buy Now' बटन पर क्लिक करेगा
function orderNow(price) {
    // सामान की गिनती 1 बढ़ाओ
    cartCount = cartCount + 1;
    
    // पुराने बिल में नए सामान का दाम जोड़ो
    totalBill = totalBill + price;
    
    // स्क्रीन पर सामान की गिनती बदलो
    document.getElementById("cart-counter").innerText = "Shopping Cart: " + cartCount + " items";
    
    // स्क्रीन पर कुल बिल का रुपया बदलो
    document.getElementById("total-bill").innerText = "Total Price: ₹" + totalBill;
    
    // 🔥 असली हैकर नियम (अगर बिल 50,000 या उससे ज़्यादा है)
    if (totalBill >= 50000) {
        document.getElementById("shipping-msg").innerText = "🎉 Congratulations! You got FREE SHIPPING! 🚚";
    } else {
        document.getElementById("shipping-msg").innerText = ""; 
    }
    
    // सुंदर सा अलर्ट मैसेज
    alert("Item added! Current Bill: ₹" + totalBill);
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

// 3. डार्क/ライト मोड बदलने का कोड
function toggleMode() {
    document.body.classList.toggle("light-theme");
    let btn = document.getElementById("modeBtn");
    if (document.body.classList.contains("light-theme")) {
        btn.innerText = "Dark Mode 🌙";
    } else {
        btn.innerText = "Light Mode ☀️";
    }
}
// 4. 🔥 कार्ट और बिल को पूरी तरह रिसेट (0) करने का कोड
function resetCart() {
    // सारे काउंटर्स वापस 0 कर दो
    cartCount = 0;
    totalBill = 0;
    
    // स्क्रीन पर लिखी हुई चीजों को बदल दो
    document.getElementById("cart-counter").innerText = "Shopping Cart: 0 items";
    document.getElementById("total-bill").innerText = "Total Price: ₹0";
    document.getElementById("shipping-msg").innerText = ""; // फ्री शिपिंग हटा दो
    
    // ग्राहक को अलर्ट मैसेज दिखाओ
    alert("Your cart has been cleared! Start shopping again. 🛍️");
}
