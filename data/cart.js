export let cart = JSON.parse(localStorage.getItem('cart')) || cart;
if(!cart){
    cart = [
        {
            productId : 'b5ee0140-4a4f-49c8-af61-1280d9e2414e',
            quantity : 2
        },
        {
            productId : '827d6cd6-6ddf-4f14-81ce-56d778428144',
            quantity : 1
        }
    ];
}



export function addToCart(productId,productQuantity)
{
    const quantity = Number(productQuantity);
    console.log(typeof(quantity) , quantity)
    let matchingItem;
        cart.forEach((item) => {
            if(productId === item.productId)
            {
                matchingItem = item; //share the storage memory location of cart.item to matchingitem that's why any update did on matchingItem has an changes on cart without directly uodating on cart 
            }
        });
        if(matchingItem)
        {
            matchingItem.quantity +=quantity;  //eg: update from matchingItem   
            console.log(matchingItem.quantity);        
        }
        else{
            cart.push({productId, quantity});
        }
    savetoStorage();
    console.log(cart);      
}

function savetoStorage()
{
    localStorage.setItem('cart',JSON.stringify(cart));
}
export function updateShoppingCart()
{
    let cartQuantity = 0;
    cart.forEach(cartItem => {
        let quantity = Number(cartItem.quantity);
        if( Number(cartItem.quantity) === 0 || cartItem.quantity===null)
        {
            console.log(`Removing item with id ${cartItem.productId} from cart as quantity is ${cartItem.quantity}`);
            removeItemfromCart(cartItem.productId);
        }
        else{
            cartQuantity += quantity;
        }
    });
    console.log(cartQuantity);
    
    return cartQuantity;
}

export function updateCartItem(productId, updatedQuantity)
{
    cart.forEach(item => {
        if(item.productId === productId)
        {
            item.quantity = Number(updatedQuantity);
        }
    });
    savetoStorage();
}

export function removeItemfromCart(productId)
{
    const newCart = [];
    cart.forEach(item => {
        
        if(item.productId !== productId)
        {
            newCart.push(item);
        }
    });
    cart = newCart;
    savetoStorage();
}