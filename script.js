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
    
    // सुंदर सा अलर्ट मैसेज
    let cartCount = 0;
let totalBill = 0;

function orderNow(price) {
    cartCount = cartCount + 1;
    totalBill = totalBill + price;
    
    document.getElementById("cart-counter").innerText = "Shopping Cart: " + cartCount + " items";
    document.getElementById("total-bill").innerText = "Total Price: ₹" + totalBill;
    
    // 🔥 इस नई जगह पर यह 'if-else' का दिमाग लगा दो
    if (totalBill >= 50000) {
        document.getElementById("shipping-msg").innerText = "🎉 Congratulations! You got FREE SHIPPING! 🚚";
    } else {
        document.getElementById("shipping-msg").innerText = ""; 
    }
    
    // यह अलर्ट वाली लाइन सबसे नीचे रहेगी
    alert("Item added! Current Bill: ₹" + totalBill);
}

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
