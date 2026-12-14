export function initFilters(){
    const form = document.querySelector('#filtersForm');
    if (!form){
        return null;
    }

    function getFilters(){
        const category = form.querySelector('input[name="category"]:checked').value;
        const brands = form.querySelectorAll('input[name="brand"]:checked');
        const minPrice = form.querySelector('input[name="min-price"]').value;
        const maxPrice = form.querySelector('input[name="max-price"]').value;

        const selectBrands = [];

        brands.forEach(function(checkbox){
            selectBrands.push(checkbox.value.toLowerCase());
        });

        return{
            category: category,
            brands: selectBrands,        
            minPrice: minPrice,
            maxPrice: maxPrice
        };

    }
    return{
       getFilters: getFilters,
       form: form
    };
}