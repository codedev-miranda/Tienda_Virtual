export function createProductCard(prod){

    const card = document.createElement('article');
    card.classList.add('product-card');

    const header = document.createElement('div');
    header.classList.add('product-card__header');

    const tag = document.createElement('span');
    tag.classList.add('product-card__tag');

    const stars = document.createElement('div');
    stars.classList.add('product-card__stars');

    const starNumbers = [1, 2, 3, 4, 5];
    starNumbers.forEach(function (num) {
        const star = document.createElement('i');
        if (num <= prod.rating) {
            star.classList.add('fa-solid', 'fa-star');
        } else {
            star.classList.add('fa-regular', 'fa-star');
        }
        stars.appendChild(star);
    });

    const img = document.createElement('img');
    img.classList.add('product-card__img');

    const content = document.createElement('div');
    content.classList.add('product-card__content');

    const title = document.createElement('h3');
    title.classList.add('product-card__title');

    const description = document.createElement('p');
    description.classList.add('product-card__description');

    const footer = document.createElement('div');
    footer.classList.add('product-card__footer');

    const priceGroup = document.createElement('div');
    priceGroup.classList.add('product-card__price-group');

    const priceLabel = document.createElement('span');
    priceLabel.classList.add('product-card__price-label');

    const price = document.createElement('span');
    price.classList.add('product-card__price');

    const btn = document.createElement('button');
    btn.classList.add('product-card__add-btn', 'btn');
    btn.type = 'button';
    btn.dataset.id = prod.id;

    const plus = document.createElement('i');
    plus.classList.add('fa-solid', 'fa-plus');

    tag.textContent = prod.tag;    
    img.src = prod.image;
    img.alt = prod.name;
    title.textContent = prod.name;
    description.textContent = prod.specs;
    priceLabel.textContent = 'Precio';
    price.textContent = 'S/' + prod.price.toFixed(2);


    header.appendChild(tag);
    header.appendChild(stars);

    content.appendChild(title);
    content.appendChild(description);
    
    footer.appendChild(priceGroup);
    footer.appendChild(btn);

    priceGroup.appendChild(priceLabel);
    priceGroup.appendChild(price);
    
    btn.appendChild(plus);
    
    card.appendChild(header);
    card.appendChild(img);
    card.appendChild(content);
    card.appendChild(footer);

    return card;
}

export function renderBestSellers(list, container){
    if(!container){
        return;
    }
    container.innerHTML = '';

    list.forEach(function (prod){
        if (prod.bestseller){
            const card = createProductCard(prod);
            container.appendChild(card);
        }
    });
}

export function renderCategoryStats(products){

    const categoryCards = document.querySelectorAll('.categories__card');

    if (categoryCards.length === 0){
        return;
    }

    const totalCategories = document.querySelector('.categories__total');

    if (totalCategories){
        totalCategories.textContent = categoryCards.length + ' CATEGORÍAS';
    }

    categoryCards.forEach(function(card){

        const category = card.dataset.category;

        let count = 0;
        let minPrice = null;

        products.forEach(function(product){

            if (product.category === category){

                count = count + 1;

                if (minPrice === null || product.price < minPrice){
                    minPrice = product.price;
                }

            }

        });

        const countElement = card.querySelector('.categories__count');

        if (countElement){
            countElement.textContent = count + ' productos';
        }

        const priceElement = card.querySelector('.categories__price');

        if (priceElement && minPrice !== null){
            priceElement.textContent = 'DESDE S/ ' + minPrice.toFixed(2);
        }

    });
}

export function renderCatalog(list, container, totalProducts){
    if (!container){
        return;
    }

    container.innerHTML = '';

    const countEl = document.querySelector('#catalogCount');
    if (countEl) {
        countEl.textContent = 'Mostrando ' + list.length + ' de ' + totalProducts + ' productos';
    }
    if (list.length === 0){
        container.innerHTML = '<p class="catalog__empty"> No se encontraron productos con esos filtros.</p>';
        return;
    }
    list.forEach(function(prod){
        const card = createProductCard(prod); 
        container.appendChild(card);
    });
}