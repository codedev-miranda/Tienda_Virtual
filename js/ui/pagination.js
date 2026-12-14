export function initPagination(updateCatalog){
    const pagination = document.querySelector('#catalogPagination');
    const pageInfo = document.querySelector('#pageInfo');
    const pageButtons = document.querySelector('#pageButtons');

    if (!pagination || !pageInfo || !pageButtons ){
        return;
    }

    let currentPage = 1;

    function getCurrentPage(){
        return currentPage;
    }

    function setCurrentPage(page){
        currentPage = page;
    }
    function getTotalPages(totalProducts){
        return Math.ceil(totalProducts / 9);
    }

    function getPageProducts(products){
        const start = (currentPage - 1) * 9;
        const end = start + 9;
    
        return products.slice(start, end);
    }
    function renderPageButtons(totalPages){
        pageButtons.innerHTML= '';
        for(let i = 1; i <= totalPages; i++){
            const button = document.createElement('button');
            button.classList.add('catalog__page-btn');
            button.textContent = i;
            button.dataset.page = i;
            pageButtons.appendChild(button);
        }
    }
    function renderPageInfo(totalPages){
        pageInfo.textContent = 'Página ' + currentPage + ' de ' + totalPages;
    }

    pageButtons.addEventListener('click', function(e){
        if(e.target.tagName === 'BUTTON'){
            const page = Number(e.target.dataset.page);
            setCurrentPage(page);
            updateCatalog();
        }
    })
    return{
        getCurrentPage,
        setCurrentPage,
        getTotalPages,
        getPageProducts,
        renderPageButtons,
        renderPageInfo
    };
 
}