let userOrder = [];  // always new order only
let total = localStorage.getItem("total");  
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let singleBuy = JSON.parse(localStorage.getItem("singleBuy")) || null;

document.addEventListener("DOMContentLoaded", () => {
  let total_Amount_Form = document.getElementById("total_Amount_Form");
  let shipment_Charges = document.getElementById("shipment_Charges");
  let totalPay = document.getElementById("totalPay");

  if (total_Amount_Form && shipment_Charges && totalPay) {
    if(singleBuy) {
      total_Amount_Form.innerText = singleBuy.title + " : $" + singleBuy.price;
      let shipment = singleBuy.price > 500 ? 0 : 50;
      shipment_Charges.innerText = "Shipment: $" + shipment;
      totalPay.innerText = "Total Payable: $" + (singleBuy.price + shipment);
    } else {
      total = parseInt(total) || 0;
      let shipment = total > 500 ? 0 : 50;
      total_Amount_Form.innerText = "Cart Total: $" + total;
      shipment_Charges.innerText = "Shipment: $" + shipment;
      totalPay.innerText = "Total Payable: $" + (total + shipment);
    }
  }
});

// **Form Validation & Order Placement**
const form = document.querySelector("form");
const paymentMethod = document.getElementById("payment");



form.addEventListener("submit", (e) => {
  e.preventDefault(); // default submit रोकें

  // Check अगर form valid है
  if (!form.checkValidity()) {
    form.reportValidity(); // HTML5 validation messages show
    return;
  }

  // Cart या singleBuy check
  if (!singleBuy && (!cart || cart.length === 0)) {
    alert("⚠️ Cart is empty. Add products first!");
    return;
  }



  if (paymentMethod.value === "card") {
    e.preventDefault(); // prevent form submission
    alert("Our website is currently under development. Credit/debit card payments are temporarily unavailable. Please make payment upon delivery. Thank you for your understanding and support.");
    return;
  }



  if (paymentMethod.value === "upi") {
    e.preventDefault(); 
    alert("Our website is currently under development. Direct UPI payments are temporarily unavailable. Please make your payment using the UPI ID: @@@@@252525. Thank you for your understanding and support.");
    return;
  }


if (paymentMethod.value === "cod") {
    e.preventDefault(); // prevent form submission
    
  









  // Order push करना
  if (singleBuy) {
    userOrder.push({
      items: [
        {
          title: singleBuy.title,
          price: singleBuy.price,
          quantity: singleBuy.quantity || 1
        }
      ],
      time: Date.now()
    });
  } else {
    userOrder.push({
      items: cart.map(item => ({
        title: item.title,
        price: item.price,
        quantity: item.quantity
      })),
      time: Date.now()
    });
  }




  console.log(userOrder);
  localStorage.setItem("userOrderList", JSON.stringify(userOrder));
  localStorage.removeItem("cart");
  localStorage.removeItem("singleBuy");

  alert("✅ Your order is placed!");
  window.location.href = "index.html"; // redirect
}

});




