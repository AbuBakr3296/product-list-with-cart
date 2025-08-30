import { data } from "./data.js";
let cart = [
    {
        qty: 1,
        name: "Waffle with Berries"
    }
]

addToCart();


function addToCart() {

    let plateCount = document.querySelectorAll(".select-qty");
    let addToCartBtns = document.querySelectorAll(".add-to-cart");
    let incrementBtn = document.querySelectorAll(".increase");
    let decrementBtn = document.querySelectorAll(".decrease");
    let orderQtySpans = document.querySelectorAll(".order-qty");
    let qtyArr = [];

    addToCartBtns.forEach((btn, index) => {
        let eventAdded = false;
        let qty;

        // lets start the dance
        btn.addEventListener("click", () => {
            // btn is clicked play hide and seek & assign qty to 1 and update qtyArr.
            btn.classList.add("hide");
            plateCount[index].classList.remove("hide");
            qty = 1;
            qtyArr[index] = qty;
            orderQtySpans[index].innerHTML = `${qty}`

            // using the flags for preventing multiple eventListners to invoke
            if (!eventAdded) {
                // Update the qtyArr as the incrementBtn is on job.
                incrementBtn[index].addEventListener("click", () => {
                    qty += 1;
                    qtyArr[index] = qty;
                    orderQtySpans[index].innerHTML = `${qty}`;
                    updateCart(qtyArr, index);
                    renderCart();
                })

                // Update the qtyArr as the decrementBtn is on job.
                decrementBtn[index].addEventListener("click", () => {
                    if (qty === 1) {
                        plateCount[index].classList.add("hide");
                        btn.classList.remove("hide");
                    }
                    qty -= 1;
                    qtyArr[index] = qty;
                    orderQtySpans[index].innerHTML = `${qty}`
                    updateCart(qtyArr, index);
                    renderCart();
                    //  hide the btns when the order qty is 0.
                })
                eventAdded = true; /* disable the flag for eternity*/
            }
            updateCart(qtyArr, index);
            renderCart();
        })
    })
    console.log(cart)
}

// function updateCart(qtyArr, index) {
//   // quantity of the respective item
//   let quantity = qtyArr[index];
//   let existingItemIndex = cart.findIndex(item => item.name === data[index].name);
  
//   if (existingItemIndex !== -1) {
//     if (quantity > 0) {
//       cart[existingItemIndex].quantity = quantity;
//     } else {
//       cart.splice(existingItemIndex, 1);
//     }
//   } else {
//     cart.push({
//       name: data[index].name,
//       quantity: qtyArr[index],
//       price: data[index].price
//     })
//   }
//   // console.log(cart);
// }

// function renderCart() {
//   let html = '';

//   cart.forEach(item => {
//     html += `<div class="strip">
//       <div class="strip-name">${item.name}</div>
//       <div class="value-and-price">
//         <span class="qty">${item.quantity}x</span>
//         <span class="unit-price">@ $${item.price}</span>
//         <span class="total-price">$${(item.price) * (item.quantity)} </span>
//         <button class="cancle-from-cart small-btn">
//           <img src="/assets/images/icon-remove-item.svg" alt="" />
//         </button>
//       </div>
//     </div>`
//   })

//   document.querySelector(".strip-box").innerHTML = html;
//   document.querySelector(".total-order").lastElementChild.innerHTML = `$${totalPrice(cart)}`;
//   removeFromCart();
// };




// function totalPrice(cart) {
//   let total = 0;
//   cart.forEach(item => {
//     total += (item.price * item.quantity);
//   })
//   return total;
// }

// function removeFromCart() {
//   let cancleBtns = document.querySelectorAll(".cancle-from-cart");

//   cancleBtns.forEach((btn,index) => {
//     btn.addEventListener("click", () => {
//       resetBtns(index);
//       cart.splice(index,1);
//       renderCart();

//       console.log(cart)
//       // resetBtns(data,index);
//     })
//   })
// }

