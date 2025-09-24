import {cart,addToCart,updateShoppingCart} from '../data/cart.js';
import {products} from '../data/products.js';
let productDisplayHTML= ``;

displayProducts();

document.querySelector('.item-count').innerHTML = updateShoppingCart();
function displayProducts()
{
    products.forEach((product) => {
        productDisplayHTML +=`<div class="item-container">
                <div class="item-box">
                    <div class="item-image">
                        <img src="./Images/${product.image}" alt="estee Lauder Serum" class="product-image">
                    </div>
                    <div class="item-description-info">
                        <div class="description">
                            ${product.name}
                        </div>
                        <div class="rating">
                            <img src="./ratings/rating-${product.rating*10}.png" alt="rating-45" class="rating-image">
                            <span class="rating-count">${product.ratingCount} ratings</span>
                        </div>
                        <div class="item-price">$${product.priceInCents}</div>
                        <div class="product-quantity-container">
                            <select name="" id="" class="item-quantity-${product.id}">
                                <option value="1" selected>1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                                <option value="6">6</option>
                                <option value="7">7</option>
                                <option value="8">8</option>
                                <option value="9">9</option>
                                <option value="10">10</option>
                            </select>

                            <div class="added-to-cart js-cart-${product.id}">
                            
                            <img src="./Icons/checkmark.png" class="added-icon">
                            Added
                        </div>
                        </div>
                        
                    </div>
                    
                </div>
                <button class="addToCartBtn js-AddToCart-btn" data-product-id= ${product.id}>Add to Cart</button>
            </div> `
    });
    const productDisplay = document.querySelector('.products-grid-container');
    productDisplay.innerHTML = productDisplayHTML;
}

let timeFlag = false;
document.querySelectorAll('.js-AddToCart-btn').forEach((button) => {
    let timeOutId;
    button.addEventListener('click', () => {
        const productId = button.dataset.productId;
        let productQuantity = document.querySelector(`.item-quantity-${productId}`).value;

        addToCart(productId,productQuantity);
        document.querySelector(`.js-cart-${productId}`).classList.add('display-added');
        setTimeout(()=>{
            if(timeOutId)
            {
                clearTimeout(timeOutId);
                console.log(`Clear Time Out is done`);
            }
            
               const timeId = setTimeout
                (()=>{document.querySelector(`.js-cart-${productId}`).classList.remove('display-added');    
            },2000);
            timeOutId = timeId;
        
        });
           
        document.querySelector('.item-count').innerHTML = updateShoppingCart();
    });          
});


