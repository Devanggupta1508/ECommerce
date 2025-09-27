let userOrder = JSON.parse(localStorage.getItem("userOrderList")) || [];
let orderContainer = document.querySelector(".orderContainer");
let total = localStorage.getItem("total");  


if (orderContainer) {
  if(userOrder.length === 0){
    let msg = document.createElement("p");
    msg.innerText = "No orders yet. Start shopping!";
    msg.classList.add("no-orders");
    orderContainer.appendChild(msg);
  } else {
    userOrder.forEach((order, index) => {
      let orderCard = document.createElement("div");
      orderCard.classList.add("order-card");

      // Header
      let orderHeader = document.createElement("div");
      orderHeader.classList.add("order-header");
      orderHeader.innerHTML = `
        <h2>Order #${index + 1}</h2>
        <span>${new Date(order.time).toLocaleString()}</span>
      `;
      orderCard.appendChild(orderHeader);

      // Items
      order.items.forEach(item => {
        let itemDiv = document.createElement("div");
        itemDiv.classList.add("order-item");
        itemDiv.innerHTML = `
          <p class="item-title">${item.title}</p>
          <p class="item-quantity">Qty: ${item.quantity}</p>
          <p class="item-price">${`Price : ,${item.price}`}</p>
          <p class="item-subtotal">Subtotal: $${item.price * item.quantity}</p>
        `;
        orderCard.appendChild(itemDiv);
      });

      // Total
      let totalAmount = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      let totalDiv = document.createElement("div");
      totalDiv.classList.add("order-total");
      totalDiv.innerText = `Total Amount: $${total}`;
      orderCard.appendChild(totalDiv);

      orderContainer.appendChild(orderCard);
    });
  }
}
