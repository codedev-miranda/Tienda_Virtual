export function initShipping(updateTotal){
    const shippingForm = document.querySelector('#shippingForm');
    const cartShipping = document.querySelector('#cartShipping');

    let shippingCost = 0;

    function getShippingCost(){
        return shippingCost;
    }

    if (!shippingForm){
        return getShippingCost;
    }

    shippingForm.addEventListener('change', function(event){
        if(event.target.name !== 'shipping'){
            return
        }

        shippingCost = Number(event.target.value);

        if(cartShipping){
            cartShipping.textContent = 'S/ ' + shippingCost.toFixed(2);
        }
        updateTotal();
    });

    return getShippingCost;
}