let cartCount = 0;
let totalBill = 0;
let laptopStock = 5;

// 1. जब कोई 'Buy Now' बटन पर क्लिक करेगा
function orderNow(price) {
    if (price === 50000 && laptopStock <= 0) {
        alert("Sorry! Coding Laptop is OUT OF STOCK now! ❌");
        return;
    }

    cartCount = cartCount + 1;
    totalBill = totalBill + price;
    
    if (price === 50000) {
        laptopStock = laptopStock - 1;
        let btn = document.getElementById("laptop-btn");
        if (laptopStock > 0) {
            btn.innerText = "Buy Now (Only " + laptopStock + " left!)";
        } else {
            btn.innerText = "OUT OF STOCK ❌";
            btn.style.backgroundColor = "#64748b";
        }
    }

    document.getElementById("cart-counter").innerText = "Shopping Cart: " + cartCount + " items";
    document.getElementById("total-bill").innerText = "Total Price: ₹" + totalBill;
    
    if (totalBill >= 50000) {
        document.getElementById("shipping-msg").innerText = "🎉 Congratulations! You got FREE SHIPPING! 🚚";
    } else {
        document.getElementById("shipping-msg").innerText = ""; 
    }
    
    alert("Item added! Current Bill: ₹" + totalBill);
}

// 2. कांटेक्ट फॉर्म और कूपन चेक करने का असली दिमाग
function submitForm() {
    let name = document.getElementById("userName").value;
    let coupon = document.getElementById("couponCode").value;
    
    // अगर यूजर ने सीक्रेट कूपन कोड 'KHATEEB10' डाला है
    if (coupon === "KHATEEB10") {
        if (totalBill > 1000) {
            totalBill = totalBill - 1000; // बिल में से ₹1,000 कम करो
            document.getElementById("total-bill").innerText = "Total Price: ₹" + totalBill;
            launchConfetti();
            alert("🎉 Jackpot! KHATEEB10 Coupon Applied. You got ₹1,000 Discount! 💸");
        } else {
            alert("Please add some items to your cart first! 🛍️");
        }
        return;
    }
    
    if (name === "") {
        alert("Please enter your name first!");
    } else {
        alert("Thank you " + name + "! Your message has reached Khateeb Bhai.");
    }
}

// 3. कार्ट खाली करने का कोड
function resetCart() {
    cartCount = 0;
    totalBill = 0;
    laptopStock = 5;
    
    document.getElementById("cart-counter").innerText = "Shopping Cart: 0 items";
    document.getElementById("total-bill").innerText = "Total Price: ₹0";
    document.getElementById("shipping-msg").innerText = "";
    
    let btn = document.getElementById("laptop-btn");
    btn.innerText = "Buy Now";
    btn.style.backgroundColor = "#ef4444";
    
    alert("Your cart has been cleared! Stock reset to 5. 🛍️");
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

// 5. ऑटोमैटिक समय स्वागत संदेश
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
// 6. 🔥 पूरे स्क्रीन पर जादुई पटाखे (Confetti) उड़ाने का असली हैकर कोड
function launchConfetti() {
    let container = document.getElementById("confetti-container");
    let colors = ["#38bdf8", "#ef4444", "#22c55e", "#eab308", "#e1306c"]; // चमकीले कलर्स

    for (let i = 0; i < 50; i++) {
        let piece = document.createElement("div");
        piece.style.position = "absolute";
        piece.style.width = Math.random() * 10 + 5 + "px";
        piece.style.height = Math.random() * 10 + 5 + "px";
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.top = "-10px";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.opacity = Math.random();
        piece.style.transform = "rotate(" + Math.random() * 360 + "deg)";
        
        // हवा में नीचे गिरने का एनीमेशन
        piece.style.transition = "all " + (Math.random() * 2 + 1) + "s linear";
        container.appendChild(piece);

        // 10 मिलीसेकंड बाद इन्हें नीचे गिराओ
        setTimeout(function() {
            piece.style.top = "100vh";
            piece.style.left = (parseFloat(piece.style.left) + (Math.random() * 20 - 10)) + "vw";
        }, 10);

        // काम खत्म होने के बाद कचरा साफ करो
        setTimeout(function() { piece.remove(); }, 3000);
    }
}
