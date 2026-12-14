import { initShipping } from "./shipping.js";

export function initCart(products, catalogBox, bestProdBox){
    const cartCount = document.querySelector('#cartCount');
    const cartItem = document.querySelector('#cartItems');
    const cartSubtotal = document.querySelector('#cartSubtotal');
    const cartShipping = document.querySelector('#cartShipping');
    const cartTotal = document.querySelector('#cartTotal');
    

    let cart = [];

    function saveCart(){
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function loadCart(){
        const savedCart = localStorage.getItem('cart');

        if (savedCart){
            cart = JSON.parse(savedCart);
        }
    }

    function updateCartCount(){

        if(!cartCount){
            return;
        }
        let total   = 0;
        cart.forEach(function(item){
            total = total + item.quantity;
        });
        cartCount.textContent = total;
    }

    function updateSubtotal(){
        

        if (!cartSubtotal){
            return;
        }

        let subtotal = 0;

        cart.forEach(function(item){
            const product = products.find(function(prod){
                return prod.id === item.id;
            });
            if (product){
                subtotal = subtotal + (product.price * item.quantity);
            }
        });
        cartSubtotal.textContent = 'S/ ' + subtotal.toFixed(2);
    }

    function updateTotal(){

        if (!cartSubtotal || !cartShipping || !cartTotal){
            return;
        }

        const subtotal = Number(cartSubtotal.textContent.replace('S/ ',''));
        const shipping = getShippingCost();
        const total = subtotal + shipping;

        cartTotal.textContent = 'S/ ' + total.toFixed(2)
    }

    const getShippingCost = initShipping(updateTotal);

    function renderCart(){

        if (!cartItem){
            return;
        }
        cartItem.innerHTML = '';

        if (cart.length === 0){
            cartItem.innerHTML = '<p>Aún no agregas productos</p>'
            return;
        }
        cart.forEach(function(item){
            const product = products.find(function(prod){
                return prod.id === item.id;
            });
            if (!product){
                return;
            }

            const card = document.createElement('article');
            card.classList.add('cart__item');
            card.dataset.id = item.id;

            const image = document.createElement('img');
            image.classList.add('cart__item-image');
            image.src = product.image;
            image.alt = product.name;

            const info = document.createElement('div');
            info.classList.add('cart__item-info')

            const name = document.createElement('h3');
            name.classList.add('cart__item-name');
            name.textContent = product.name;

            const price = document.createElement('p');
            price.classList.add('cart__item-price');
            price.textContent = 'S/ ' + product.price.toFixed(2);

            info.appendChild(name);
            info.appendChild(price);

            card.appendChild(image);
            card.appendChild(info);

            const quantity = document.createElement('div');
            quantity.classList.add('cart__quantity');

            const minusBtn = document.createElement('button');
            minusBtn.classList.add('cart__quantity-btn');
            minusBtn.textContent = '-';
            minusBtn.dataset.action = 'decrease';
            
            const plusBtn = document.createElement('button');
            plusBtn.classList.add('cart__quantity-btn');
            plusBtn.textContent = '+';
            plusBtn.dataset.action = 'increase';

            const quantityValue = document.createElement('span');
            quantityValue.classList.add('cart__quantity-value');
            quantityValue.textContent = item.quantity;

            quantity.appendChild(minusBtn);
            quantity.appendChild(quantityValue);
            quantity.appendChild(plusBtn)

            const removeBtn = document.createElement('button');
            removeBtn.classList.add('cart__remove-btn');
            removeBtn.textContent = 'Eliminar';
            removeBtn.dataset.action = 'remove';

            info.appendChild(quantity);
            card.appendChild(removeBtn);
            cartItem.appendChild(card);
        });
    }

    loadCart();
    updateCartCount();
    updateSubtotal();
    updateTotal();
    renderCart();

    function addCardEvent (container){


        if (!container){
            return;
        }

        container.addEventListener('click', function(event){
            const button = event.target.closest('.product-card__add-btn')

            if (!button){
                return;
            }

            const productId = Number(button.dataset.id);

            const product = products.find(function(prod){
                return prod.id === productId
            });
            if (!product){
                return;
            }
            const existingProduct = cart.find(function(item){
                return item.id === productId
            });

            if (existingProduct){
                existingProduct.quantity = existingProduct.quantity + 1;
            }else{
                    cart.push({
                    id: productId,
                    quantity: 1
                });
            }
            saveCart();
            updateCartCount();
            updateSubtotal();
            updateTotal();
            renderCart();
        });
    }

    function updateCartEvent(){
        if(!cartItem){
            return;
        }
        cartItem.addEventListener('click', function(event){
            const button = event.target.closest('button');
            if (!button){
                return;
            }
            const action = button.dataset.action;
            const card = button.closest('.cart__item');

            if (!card){
                return;
            }
            const productId = Number(card.dataset.id);

            const cartProduct = cart.find(function (item) {
                return item.id === productId
            });

            if (!cartProduct){
                return;
            }
            if (action === 'increase'){
                cartProduct.quantity = cartProduct.quantity + 1;
            } else if (action === 'decrease'){
                if (cartProduct.quantity > 1){
                    cartProduct.quantity = cartProduct.quantity - 1;
                }
            } else if (action === 'remove'){
                cart.splice(cart.indexOf(cartProduct), 1);
            }

            saveCart();
            updateCartCount();
            updateSubtotal();
            updateTotal();
            renderCart();
        });
    }
    function initCheckout(){
        const checkoutBtn = document.querySelector('.cart__chekout-btn');

        if (!checkoutBtn){
            return;
        }

        checkoutBtn.addEventListener('click', function(){

            if (cart.length === 0){
                alert('Tu carrito está vacío');
                return;
            }

            let message = 'Hola, quiero realizar el siguiente pedido:\n\n';
            let subtotal = 0;

            cart.forEach(function(item){
                const product = products.find(function(prod){
                    return prod.id === item.id;
                });

                if (!product){
                    return;
                }

                const itemTotal = product.price * item.quantity;
                subtotal = subtotal + itemTotal;

                message += product.name + '\n';
                message += 'Cantidad: ' + item.quantity + '\n';
                message += 'Precio: S/ ' + itemTotal.toFixed(2) + '\n\n';
            });

            const shipping = getShippingCost();
            const total = subtotal + shipping;

            message += 'Subtotal: S/ ' + subtotal.toFixed(2) + '\n';
            message += 'Envío: S/ ' + shipping.toFixed(2) + '\n';
            message += 'Total: S/ ' + total.toFixed(2);

            const whatsappUrl = 'https://wa.me/51940770065?text=' + encodeURIComponent(message);

            window.open(whatsappUrl, '_blank');
        });
    }


    addCardEvent(catalogBox);
    addCardEvent(bestProdBox);
    updateCartEvent();
    initCheckout();
}



