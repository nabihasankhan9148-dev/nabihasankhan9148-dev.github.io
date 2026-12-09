let totalItems = 0; 
let itemsTotal = 0; 
let gstTax = 0;     
let totalBill = 0;   
let laptopStock = 5; 

// 💾 1. ब्राउज़र की तिजोरी में डेटा सेव करने का फंक्शन
function saveData() {
    localStorage.setItem('totalItems', totalItems);
    localStorage.setItem('itemsTotal', itemsTotal);
    localStorage.setItem('gstTax', gstTax);
    localStorage.setItem('totalBill', totalBill);
    localStorage.setItem('laptopStock', laptopStock);
}

// 🔄 2. पेज लोड होते ही तिजोरी से डेटा निकालने का फंक्शन
function loadData() {
    showGreeting(); // तेरा पुराना ग्रीटिंग फंक्शन

    // अगर तिजोरी में पहले से कार्ट का डेटा मौजूद है
    if (localStorage.getItem('totalItems') !== null) {
        totalItems = parseInt(localStorage.getItem('totalItems'));
        itemsTotal = parseFloat(localStorage.getItem('itemsTotal'));
        gstTax = parseFloat(localStorage.getItem('gstTax'));
        totalBill = parseFloat(localStorage.getItem('totalBill'));
        laptopStock = parseInt(localStorage.getItem('laptopStock'));

        // स्क्रीन पर सब कुछ अपडेट करो
        document.getElementById("cart-count").innerText = totalItems;
        document.getElementById("sub-total").innerText = "Items Price: ₹" + itemsTotal;
        document.getElementById("gst-tax").innerText = "GST (18%): ₹" + gstTax;
        document.getElementById("total-bill").innerText = "Total Payable: ₹" + totalBill;

        // लैपटॉप बटन का स्टॉक वापस सेट करो
        let btn = document.getElementById("laptop-btn");
        if (laptopStock > 0 && laptopStock < 5) {
            btn.innerText = "Buy Now (Only " + laptopStock + " left!)";
        } else if (laptopStock <= 0) {
            btn.innerText = "OUT OF STOCK ❌";
            btn.style.backgroundColor = "#64748b";
        }

        // फ्री shipping का मैसेज वापस सेट करो
        if (totalBill >= 50000) {
            document.getElementById("shipping-msg").innerText = "🎉 Congratulations! You got FREE SHIPPING! 🚚";
        }
    }

    // 🌟 थीम चेक करने का लॉजिक (यहाँ जोड़ दिया है)
    if (localStorage.getItem("selectedTheme") === "light") {
        document.body.classList.add("light-theme");
        document.getElementById("modeBtn").innerText = "Dark Mode 🌙";
    } else {
        document.body.classList.remove("light-theme");
        document.getElementById("modeBtn").innerText = "Light Mode ☀️";
    }
}

function orderNow(price) {
    if (price === 50000 && laptopStock <= 0) {
        alert("Sorry! Coding Laptop is OUT OF STOCK now! ❌");
        return;
    }

    totalItems = totalItems + 1;
    document.getElementById("cart-count").innerText = totalItems;

    itemsTotal = itemsTotal + price;
    gstTax = (itemsTotal * 18) / 100;
    totalBill = itemsTotal + gstTax;
    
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

    document.getElementById("sub-total").innerText = "Items Price: ₹" + itemsTotal;
    document.getElementById("gst-tax").innerText = "GST (18%): ₹" + gstTax;
    document.getElementById("total-bill").innerText = "Total Payable: ₹" + totalBill;
    
    if (totalBill >= 50000) {
        document.getElementById("shipping-msg").innerText = "🎉 Congratulations! You got FREE SHIPPING! 🚚";
    } else {
        document.getElementById("shipping-msg").innerText = ""; 
    }

    saveData(); 
}

function submitForm() {
    let name = document.getElementById("userName").value;
    let coupon = document.getElementById("couponCode").value;
    
    if (coupon === "KHATEEB10") {
        if (totalBill > 1000) {
            totalBill = totalBill - 1000; 
            document.getElementById("total-bill").innerText = "Total Payable: ₹" + totalBill;
            launchConfetti(); 
            alert("🎉 Jackpot! KHATEEB10 Coupon Applied. You got ₹1,000 Discount! 💸");
            saveData(); 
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

function resetCart() {
    totalItems = 0;
    itemsTotal = 0;
    gstTax = 0;
    totalBill = 0;
    laptopStock = 5;
    
    document.getElementById("cart-count").innerText = "0";
    document.getElementById("sub-total").innerText = "Items Price: ₹0";
    document.getElementById("gst-tax").innerText = "GST (18%): ₹0";
    document.getElementById("total-bill").innerText = "Total Payable: ₹0";
    document.getElementById("shipping-msg").innerText = "";
    
    let btn = document.getElementById("laptop-btn");
    btn.innerText = "Buy Now";
    btn.style.backgroundColor = ""; 
    
    localStorage.clear(); // 🗑️ कार्ट रीसेट होते ही तिजोरी पूरी साफ!
    
    alert("Your cart has been cleared! All calculations reset. 🛍️");
}

// 🌟 थीम बदलने और उसे तिजोरी में सेव करने का नया फंक्शन
function toggleMode() {
    document.body.classList.toggle("light-theme");
    let btn = document.getElementById("modeBtn");
    
    if (document.body.classList.contains("light-theme")) {
        btn.innerText = "Dark Mode 🌙";
        localStorage.setItem("selectedTheme", "light"); // तिजोरी में लाइट सेव किया
    } else {
        btn.innerText = "Light Mode ☀️";
        localStorage.setItem("selectedTheme", "dark");  // तिजोरी में डार्क सेव किया
    }
}

function showGreeting() {
    let hour = new Date().getHours();
    let greeting = "";
    if (hour < 12) greeting = "Good Morning ☀️ Welcome to Khateeb's World";
    else if (hour < 17) greeting = "Good Afternoon 🌤️ Welcome to Khateeb's World";
    else if (hour < 21) greeting = "Good Evening 🌆 Welcome to Khateeb's World";
    else greeting = "Good Night 🌙 Welcome to Khateeb's World";
    document.getElementById("greeting-msg").innerText = greeting;
}

window.onload = loadData;

function launchConfetti() {
    const container = document.getElementById("confetti-container");
    container.innerHTML = ""; 
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        const colors = ["#38bdf8", "#ef4444", "#22c55e", "#eab308", "#a855f7", "#f43f5e"];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.style.position = "absolute";
        confetti.style.width = Math.random() * 8 + 6 + "px";
        confetti.style.height = Math.random() * 15 + 10 + "px";
        confetti.style.backgroundColor = randomColor;
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";
        confetti.style.borderRadius = "3px";
        
        const duration = Math.random() * 3 + 2; 
        confetti.style.transition = `transform ${duration}s linear, top ${duration}s linear, opacity ${duration}s linear`;
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.style.top = "100vh";
            confetti.style.transform = `rotate(${Math.random() * 360}deg) translateX(${Math.random() * 100 - 50}px)`;
            confetti.style.opacity = "0";
        }, 100);
    }
}
