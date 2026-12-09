// शुरुआत में काउंटर्स और लैपटॉप का स्टॉक
let itemsTotal = 0; // बिना टैक्स के दाम
let gstTax = 0;     // टैक्स का रुपया
let totalBill = 0;   // फाइनल पक्का बिल
let laptopStock = 5;

// 1. जब कोई प्रोडक्ट के 'Buy Now' बटन पर क्लिक करेगा
function orderNow(price) {
    if (price === 50000 && laptopStock <= 0) {
        alert("Sorry! Coding Laptop is OUT OF STOCK now! ❌");
        return;
    }

    // 1. पुराने दाम में नए सामान का असली दाम जोड़ो
    itemsTotal = itemsTotal + price;
    
    // 🔥 2. जादुई फार्मूला: कुल दाम का 18% GST टैक्स निकालो
    gstTax = (itemsTotal * 18) / 100;
    
    // 3. असली दाम और टैक्स को जोड़कर फाइनल बिल बनाओ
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

    // स्क्रीन पर तीनों बिल काउंटर्स को लाइव बदलो
    document.getElementById("sub-total").innerText = "Items Price: ₹" + itemsTotal;
    document.getElementById("gst-tax").innerText = "GST (18%): ₹" + gstTax;
    document.getElementById("total-bill").innerText = "Total Payable: ₹" + totalBill;
    
    // फ्री शिपिंग का नियम (फाइनल बिल पर)
    if (totalBill >= 50000) {
        document.getElementById("shipping-msg").innerText = "🎉 Congratulations! You got FREE SHIPPING! 🚚";
    } else {
        document.getElementById("shipping-msg").innerText = ""; 
    }
    
    alert("Item added! Subtotal: ₹" + itemsTotal + " + GST: ₹" + gstTax);
}

// 2. कांटेक्ट फॉर्म और कूपन चेक करने का दिमाग
function submitForm() {
    let name = document.getElementById("userName").value;
    let coupon = document.getElementById("couponCode").value;
    
    if (coupon === "KHATEEB10") {
        if (totalBill > 1000) {
            // कूपन लगाने पर फाइनल बिल में से ₹1,000 कम करो
            totalBill = totalBill - 1000; 
            document.getElementById("total-bill").innerText = "Total Payable: ₹" + totalBill;
            
            // पटाखा एनीमेशन चालू करो (अगर फंक्शन नीचे बना है)
            if (typeof launchConfetti === "function") launchConfetti();
            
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

// 3. कार्ट खाली करने (Reset) का कोड
function resetCart() {
    itemsTotal = 0;
    gstTax = 0;
    totalBill = 0;
    laptopStock = 5;
    
    document.getElementById("sub-total").innerText = "Items Price: ₹0";
    document.getElementById("gst-tax").innerText = "GST (18%): ₹0";
    document.getElementById("total-bill").innerText = "Total Payable: ₹0";
    document.getElementById("shipping-msg").innerText = "";
    
    let btn = document.getElementById("laptop-btn");
    btn.innerText = "Buy Now";
    btn.style.backgroundColor = "#ef4444";
    
    alert("Your cart has been cleared! All calculations reset. 🛍️");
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
let totalItems = 0;
let totalCost = 0;

function orderNow(price) {
    // 1 आइटम बढ़ाएं
    totalItems = totalItems + 1;
    document.getElementById("cart-count").innerText = totalItems;

    // कीमत जोड़ें
    totalCost = totalCost + price;
    document.getElementById("total-price").innerText = totalCost;
}
