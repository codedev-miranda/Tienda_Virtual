export function initSort(){
    const select = document.querySelector('#sortSelect');

    if (!select){
        return null;
    }

    function getSortOption(){
        return select.value;
    }
    
    return {
        getSortOption: getSortOption,
        select: select
    };
}