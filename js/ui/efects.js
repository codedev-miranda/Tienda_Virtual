export function initSlider(){
    const track = document.querySelector('#bestProdBox');
    const prevBtn = document.querySelector('.bestsellers__arrow--prev');
    const nexBtn = document.querySelector('.bestsellers__arrow--next');

    if (!track || !prevBtn || !nexBtn){
        return;
    }

    const cards = track.querySelectorAll('.product-card');
    let starIndex = 0;

    function getVisibleCount(){
        if (window.innerWidth <= 600){
            return 1;
        }else if (window.innerWidth <= 992){
            return 2;
        }else{
            return 4;
        }
    } 

    function updateSlider(){
        
        const visibleCount = getVisibleCount();

        if (starIndex > cards.length - visibleCount){
            starIndex = cards.length - visibleCount;
        }
        cards.forEach(function(card, index){
            if (index >= starIndex && index < starIndex + visibleCount){
                card.classList.remove('is-hidden');
            }else{
                card.classList.add('is-hidden');
            }
        });
    }
    nexBtn.addEventListener('click', function(){
        const visibleCount = getVisibleCount();
        starIndex = starIndex + 1;
        if (starIndex > cards.length - visibleCount){
            starIndex = 0;
        }
        updateSlider();
    })
    prevBtn.addEventListener('click', function (){
        const visibleCount = getVisibleCount();
        starIndex = starIndex - 1;
        if(starIndex < 0){
            starIndex = cards.length - visibleCount;
        }
        updateSlider();
    });
    window.addEventListener('resize', updateSlider);
    updateSlider();
}