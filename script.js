// शुरुआत में काउंटर्स और लैपटॉप का स्टॉक (सिर्फ 5 पीस बचे हैं)
let cartCount = 0;
let totalBill = 0;
let laptopStock = 5;

// 1. जब कोई प्रोडक्ट के 'Buy Now' बटन पर क्लिक करेगा
function orderNow(price) {
    // 🔥 अगर लैपटॉप खरीदा जा रहा है और स्टॉक खत्म हो गया है
    if (price === 50000 && laptopStock <= 0) {
        alert("Sorry! Coding Laptop is OUT OF STOCK now! ❌");
        return; // यहीं से कोड रोक दो, आगे बिल नहीं बढ़ेगा
    }

    // अगर स्टॉक है, तो सामान और रुपये जोड़ो
    cartCount = cartCount + 1;
    totalBill = totalBill + price;
    
    // अगर लैपटॉप खरीदा है, तो स्टॉक में से 1 कम करो
    if (price === 50000) {
        laptopStock = laptopStock - 1;
        // बटन पर बचा हुआ स्टॉक दिखाओ
        let btn = document.getElementById("laptop-btn");
        if (laptopStock > 0) {
            btn.innerText = "Buy Now (Only " + laptopStock + " left!)";
        } else {
            btn.innerText = "OUT OF STOCK ❌";
            btn.style.backgroundColor = "#64748b"; // बटन का रंग बदलकर ग्रे कर दो
        }
    }

    // स्क्रीन पर काउंटर्स बदलो
    document.getElementById("cart-counter").innerText = "Shopping Cart: " + cartCount + " items";
    document.getElementById("total-bill").innerText = "Total Price: ₹" + totalBill;
    
    // फ्री शिपिंग का नियम
    if (totalBill >= 50000) {
        document.getElementById("shipping-msg").innerText = "🎉 Congratulations! You got FREE SHIPPING! 🚚";
    } else {
        document.getElementById("shipping-msg").innerText = ""; 
    }
    
    alert("Item added! Current Bill: ₹" + totalBill);
}

// 2. कार्ट खाली करने का कोड
function resetCart() {
    cartCount = 0;
    totalBill = 0;
    laptopStock = 5; // स्टॉक वापस 5 कर दो
    
    document.getElementById("cart-counter").innerText = "Shopping Cart: 0 items";
    document.getElementById("total-bill").innerText = "Total Price: ₹0";
    document.getElementById("shipping-msg").innerText = "";
    
    let btn = document.getElementById("laptop-btn");
    btn.innerText = "Buy Now";
    btn.style.backgroundColor = "#ef4444"; // बटन का रंग वापस लाल कर दो
    
    alert("Your cart has been cleared! Stock reset to 5. 🛍️");
}

// 3. सेंड मैसेज बटन का कोड
function submitForm() {
    let name = document.getElementById("userName").value;
    if (name === "") {
        alert("Please enter your name first!");
    } else {
        alert("Thank you " + name + "! Your message has reached Khateeb Bhai.");
    }
}

// 4. डार्क/लाइट मोड बदलने का कोड
function toggleMode() {
    document.body.classList.toggle("light-theme");
    let btn = document.getElementById("modeBtn");
    if (document.body.classList.contains("light-theme")) {
        btn.innerText = "Dark Mode 🌙";
    } else {
        btn.innerText = "Light Mode ☀️";
    }
}

// 5. ऑटोमैटिक समय के हिसाब से मैसेज
function showGreeting() {
    let hour = new Date().getHours();
    let greeting = "";
    if (hour < 12) greeting = "Good Morning ☀️ Welcome to Khateeb's World";
    else if (hour < 17) greeting = "Good Afternoon 🌤️ Welcome to Khateeb's World";
    else if (hour < 21) greeting = "Good Evening 🌆 Welcome to Khateeb's World";
    else greeting = "Good Night 🌙 Welcome to Khateeb's World";
    document.getElementById("greeting-msg").innerText = greeting;
}
window.onload = showGreeting;
