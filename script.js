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
