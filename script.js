// 1. Buy Now Button Code
function orderNow() {
    alert("Awesome! Your order has been booked successfully.");
}

// 2. Send Message Button Code
function submitForm() {
    let name = document.getElementById("userName").value;
    
    if (name === "") {
        alert("Please enter your name first!");
    } else {
        alert("Thank you " + name + "! Your message has reached Khateeb Bhai.");
    }
}
