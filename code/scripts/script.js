import { data } from './data.js';

function renderHtml() {
    let html = '';
    data.forEach(obj => {
        html += `
        <div class="item-card">
                <div class="card-wraper">
                    <img src="${obj.image.desktop}" alt="">
                    <button class="add-to-cart">
                        <img src="/assets/images/icon-add-to-cart.svg" alt="">
                        <span>Add to Cart</span>
                    </button>
                    <div class="select-qty hide">
                        <span class="decrease"><img src="/assets/images/icon-decrement-quantity.svg" alt=""></span>
                        <span class="order-qty" >2</span>
                        <span class="increase"><img src="/assets/images/icon-increment-quantity.svg" alt=""></span>
                    </div>
                    <p class="category">${obj.category}</p>
                    <p class="name">${obj.name}</p>
                <p class="price">$${obj.price}</p>
                </div>
            </div>
        `
    })
    document.querySelector(".item-container").innerHTML = html;

}
renderHtml();

