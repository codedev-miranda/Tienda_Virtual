import { initMenu } from './ui/menu.js';
import { products } from './data/products.js';
import { 
    renderBestSellers,
    renderCategoryStats,
    renderCatalog
} from './ui/render.js';
import { initSlider } from './ui/efects.js';
import { initFilters } from './ui/filters.js';
import { initSearch } from './ui/search.js';
import { initSort } from './ui/sort.js';
import { initPagination } from './ui/pagination.js';
import { initCart } from './logic/cart.js';

const bestProdBox = document.querySelector('#bestProdBox');
const catalogBox = document.querySelector('#catalogBox');

initMenu();
renderBestSellers(products, bestProdBox);
renderCategoryStats(products);
initSlider();
initCart(products, catalogBox, bestProdBox);

if (catalogBox){

    const filters = initFilters();
    const search = initSearch();
    const sort = initSort();

    function updateCatalog(){

        let filteredProducts = products;

        const filtersValues = filters.getFilters();
        const searchText = search.getSearchText(); 
        const sortOption = sort.getSortOption();


        filteredProducts = filteredProducts.filter(function(prod){
            const matchCategory = filtersValues.category === 'todos'
            || prod.category === filtersValues.category;

            const matchBrand = filtersValues.brands.length === 0
            || filtersValues.brands.includes(prod.brand.toLowerCase());

            const matchPrice = (filtersValues.minPrice === ''
            || prod.price >= Number(filtersValues.minPrice))
            && (filtersValues.maxPrice === ''
            || prod.price <= Number(filtersValues.maxPrice));


            return matchCategory && matchBrand && matchPrice;
        });

        if (searchText !== ''){
            filteredProducts = filteredProducts.filter(function(prod){
                return prod.name.toLocaleLowerCase().includes(searchText)
                ||  prod.brand.toLocaleLowerCase().includes(searchText)
                ||  prod.category.toLocaleLowerCase().includes(searchText);
            })
        }

        if (sortOption === 'price-asc'){
            filteredProducts.sort(function(a, b){
                return a.price - b.price;
            });
        }else if (sortOption === 'price-desc'){
            filteredProducts.sort(function(a, b){
                return b.price - a.price;
            });
        }

        const totalPages = pagination.getTotalPages(filteredProducts.length);

        pagination.renderPageButtons(totalPages);
        pagination.renderPageInfo(totalPages);

        const pageProducts = pagination.getPageProducts(filteredProducts);

        renderCatalog(pageProducts, catalogBox, products.length);
    }



    const pagination = initPagination(updateCatalog);
    updateCatalog();

    filters.form.addEventListener('submit', function(e){
        e.preventDefault();
        pagination.setCurrentPage(1);
        updateCatalog();
    });

    filters.form.addEventListener('reset', function(){
        setTimeout(updateCatalog, 0);
    });

    search.input.addEventListener('input', function(){
        pagination.setCurrentPage(1);
        updateCatalog();
    });

    sort.select.addEventListener('change', function(){
        pagination.setCurrentPage(1);
        updateCatalog();
    });
}