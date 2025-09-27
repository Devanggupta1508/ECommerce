// ==================== GLOBAL CART VARIABLES ====================
let userCart = [];
let total_Amount_cart = 0;

// ==================== PROFILE & CART TOGGLE ====================
const profile = document.getElementById("profile");
const cartIcon = document.getElementById("cartIcon");

const profileMenu = document.querySelector(".user");
const cartMenu = document.querySelector(".cart_item");

// Profile click
profile.addEventListener("click", (e) => {
  e.stopPropagation();
  profileMenu.classList.toggle("show");
  cartMenu.classList.remove("show"); // ek time par sirf ek menu
});


  // ✅ Agar cart empty hai
  let cart_Empty_p = document.getElementById("cart_Empty");
  if (userCart.length === 0) {
    cart_Empty_p.innerText = "Your cart is empty";
  } else {
    cart_Empty_p.innerText = "";
  }

// Bahar click → dono close
document.addEventListener("click", (e) => {
  if (!profileMenu.contains(e.target) && e.target.id !== "profile") {
    profileMenu.classList.remove("show");
  }
  if (!cartMenu.contains(e.target) && !cartIcon.contains(e.target)) {
    cartMenu.classList.remove("show");
  }
});

// ==================== HAMBURGER MENU ====================
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  document.body.classList.toggle("menu-open");
});


// API Toggle 
let product_API = "https://dummyjson.com/products";
let container = document.querySelector(".container");

let products = async () => {
  let productData = await fetch(product_API);
  let product_res = await productData.json();

  product_res.products.forEach((item) => {
    let div = document.createElement("div");
    div.classList.add("item");
    container.append(div);

    let title = document.createElement("h4");
    let description = document.createElement("p");
    description.classList.add("description");

    let price = document.createElement("p");
    price.classList.add("price");

    let stock = document.createElement("p");
    stock.classList.add("stock");

    let addtocart = document.createElement("button");
    addtocart.classList.add("cart");
    addtocart.innerText = "Add To Cart";

    let buy = document.createElement("button");
    buy.classList.add("buy");
    buy.innerText = ">> Buy Now";

    title.innerText = item.title;
    description.innerText = item.description;
    price.innerText = "$ " + item.price;
    stock.innerText = "Stock available: " + item.stock;

    let img = document.createElement("img");
    img.src = item.thumbnail;
    img.alt = item.title;

    div.append(img, title, description, price, stock, addtocart, buy);
  
    //buy function calling

function handleBuy(item, stockElement, source) {

  if (item.stock > 0) {
    item.stock--;
    stockElement.innerText = "Stock available: " + item.stock;

    // agar single buy hai toh bas ek item save karo
    if (source === "SINGLE") {
      localStorage.setItem("singleBuy", JSON.stringify({ title: item.title, price: item.price }));
    }

    alert(item.title + " purchased!");
    window.location.href = "E-commerceForm.html"; // redirect
  } else {
    alert("Out of stock!");
  }
}





// ✅ Buy button
  buy.addEventListener("click", () => {
  handleBuy(item, stock);
});

buy.addEventListener("click", () => {
  handleBuy(item, stock, "SINGLE");
});


    
    // ✅ div/card Cart button
    let cart_tags = document.getElementById("cart_tags");
    addtocart.addEventListener("click", () => {  //div cart button click 
               
         let cart_Empty_p = document.getElementById("cart_Empty");
cart_Empty_p.innerText = "";  // when cart button is click in div cartEmpty p is clear

     



      // add item in array
      userCart.push({ title: item.title, price: item.price });
      console.log(userCart);

      let cart_item = document.querySelector(".cart_item");
       
         



      // cart menu iteam show in cart 
      let row = document.createElement("div");
      row.classList.add("cart-row");

      let item_Title = document.createElement("p");
      item_Title.innerText = item.title + " = $" + item.price;

      let delete_Item = document.createElement("button");
      delete_Item.classList.add("delete-btn");

      let icon = document.createElement("i");
      icon.classList.add("fa-solid", "fa-trash");
      delete_Item.appendChild(icon);


      //buy now button in cart menu in all list
let cartBuy = document.createElement("button");
cartBuy.classList.add("buy");
 
cartBuy.innerText = ">> Buy Now"; 

cartBuy.addEventListener("click", () => {
  handleBuy(item, stock, "CARD");
});

      row.append(item_Title, delete_Item,cartBuy);
      cart_item.append(row);

      // update badge
      cart_tags.innerText = userCart.length;

 // ✅ total calculate
total_Amount_cart = userCart.reduce((acc, cur) => acc + cur.price, 0);

let total_Amount = document.querySelector(".total_Amount");
let totalText = document.querySelector(".totalText");
let all_Buy_Now = document.querySelector(".buy_All");

if (!total_Amount) {
  total_Amount = document.createElement("p");
  total_Amount.classList.add("total_Amount");

  totalText = document.createElement("span");
  totalText.classList.add("totalText");
  total_Amount.appendChild(totalText);

  all_Buy_Now = document.createElement("button");
  all_Buy_Now.innerText = ">> Proceed to Checkout";
  all_Buy_Now.classList.add("buy_All");

    
}
cart_item.appendChild(total_Amount);

  cart_item.appendChild(all_Buy_Now);

all_Buy_Now.addEventListener("click", () => {
  handleBuy(item, stock);
});

// ✅ sirf text update karo
totalText.innerText = "Total: $" + total_Amount_cart;

// save cart + total
localStorage.setItem("cart", JSON.stringify(userCart));
localStorage.setItem("total", total_Amount_cart);




      // delete button ka event
      delete_Item.addEventListener("click", () => {
      

        // remove element 
const idx = userCart.findIndex(p => p.title === item.title);

// Agar index mila (> -1) to splice se ek element hata do
if (idx > -1) {
  userCart.splice(idx, 1);
          row.remove();

}



        // badge update
        cart_tags.innerText = userCart.length;

        // total update
        if(userCart.length === 0){
               total_Amount.style.display = "none";
 }
 else{
        total_Amount_cart = userCart.reduce((acc, cur) => acc + cur.price, 0);
        total_Amount.innerText = "Total: $" + total_Amount_cart;
 }

 

              

           
      });
    });
  });

};

products();

// ✅ Cart Toggle
let cartBox = document.querySelector(".cart_item");

cartIcon.addEventListener("click", (e) => {
  e.stopPropagation();
  cartBox.classList.toggle("show");
       let cart_Empty_p = document.getElementById("cart_Empty");
       if(userCart.length===0){
    console.log("cart is empty");
    cart_Empty_p.innerText = "Your cart is empty";

  }


});

// Bahar click → close cart
document.addEventListener("click", (e) => {
  if (!cartBox.contains(e.target) && !cartIcon.contains(e.target)) {
    cartBox.classList.remove("show");
  }
});


        let deleteAccount = document.getElementById("deleteAccount");

          deleteAccount.addEventListener("click",()=>{
             
            alert("You  Delete Your Account");
          });



          let myOrder = document.getElementById("myOrder");
           
          myOrder.addEventListener("click",()=>{
            window.location.href = "E-commerceOrder.html"; 
          });








