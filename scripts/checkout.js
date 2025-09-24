import {cart,updateShoppingCart,removeItemfromCart,updateCartItem} from '../data/cart.js';
import {products} from '../data/products.js';
import * as util from '../utils/money.js';
console.log(cart);
let orderItemHTML =``;

updateCheckoutItemCount();

  cart.forEach(cartItem => {
    let matchingProduct;
  products.forEach(product => {
    if(cartItem.productId === product.id)
    {
        matchingProduct = product;
    }
    }); 
      orderItemHTML += `<div class="order-item-container js-cart-item-container-${matchingProduct.id}">
            <div class="deliveryDate">Delivery Date: Tuseday, June 21
            </div>

            <div class="item-details">
                <div class="item-updates">
                    <div class="orderImage-container">
                        <img src="./Images/${matchingProduct.image}" alt="" class="order-image">
                    </div>
            
                    <div class="item-update-details">
                        <div class="item-name">${matchingProduct.name} </div>
                
                        <div class="item-price">$${util.formatCurrency(matchingProduct.priceInCents)}</div>
                        <span> Quantity: 
                        <span class="item-quantity js-quantity-${matchingProduct.id}"> ${cartItem.quantity} </span>
                        </span>
                            <span class="link-primary update-link" data-product-Id=${matchingProduct.id}> Update </span>

                           

                            <input type=number class="quantity-input js-inputUpdate-${matchingProduct.id}" id="qauantityTxt" >

                            <span class="link-primary save-quantity-link" data-product-Id=${matchingProduct.id}>Save</span> 
                            
                            
                            <span class="link-primary delete-link" data-product-Id=${matchingProduct.id}>Delete</span>
                            
                            
                        
                    </div>
                </div>
                <div class="order-item-info">
                    <div class="delivery-text">
                        Choose a delivery option:
                    </div>
                    <div class="shipping-date-container">
                        <input type="radio" class="" checked name="delivery-option1">
                        <div>
                            <div class="shipping-date">Tuesday, June 21 </div>
                            <div class="shipping-price">FREE Shipping</div>
                        </div>   
                    </div>
                    <div class="shipping-date-container">
                        <input type="radio" class="" name="delivery-option1">
                        <div>
                            <div class="shipping-date">Tuesday, June 15 </div>
                            <div class="shipping-price">$4.99 Shipping</div>
                        </div>               
                    </div>
                    <div class="shipping-date-container">
                        <input type="radio" class="" name="delivery-option1">
                        <div>
                            <div class="shipping-date">Tuesday, June 13 </div>
                            <div class="shipping-price">$9.99 Shipping</div>
                        </div>               
                    </div>
                </div>
            </div>
        </div>`
    
});

document.querySelector('.order-summary').innerHTML = orderItemHTML;

document.querySelectorAll('.update-link')
  .forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      const container = document.querySelector(
        `.js-cart-item-container-${productId}`);
        
      container.classList.add('is-editing-quantity');

    });
  });

document.querySelectorAll('.save-quantity-link').forEach((saveLink) => {
    const productId = saveLink.dataset.productId; 
    const inputQuantity = document.querySelector(`.js-inputUpdate-${productId}`);
    saveLink.addEventListener('click', () => {
        
        updateProuctQuantity(productId,inputQuantity);
    });
    document.querySelector(`.js-inputUpdate-${productId}`).addEventListener('keydown',(event) => {
        if(event.key === 'Enter')
        {
            updateProuctQuantity(productId,inputQuantity);
        }
        else if(event.key === 'Escape')
        {
            const container = document.querySelector(
        `.js-cart-item-container-${productId}`);
        
            container.classList.remove('is-editing-quantity');
        }
    });
});

document.querySelectorAll('.delete-link').forEach(delLink => {
    delLink.addEventListener('click', () => {
        const productId = delLink.dataset.productId; 
        removeItemfromCart(productId);
        updateCheckoutItemCount();
    });
});


function updateProuctQuantity(productId,inputQuantity)
{
    const quantity = Number(inputQuantity.value); console.log(typeof quantity + ' and  q is '+ quantity);
    if(quantity <=0 || quantity>1000)
    {
        console.log('updatedQuantity'+ 'if condition');
        alert('Please enter valid quantity between 1 and 1000');
        return;
    }
    const container = document.querySelector(
        `.js-cart-item-container-${productId}`);
        
    container.classList.remove('is-editing-quantity');
    updateCartItem(productId, quantity);
    updateCheckoutItemCount();
}

function updateCheckoutItemCount()
{
    let quantity = 0;
    cart.forEach(cartItem => {
        quantity += Number(cartItem.quantity);
    });
    document.querySelector('.checkout-text').innerHTML = `Checkout (${quantity} items)`;
}