export function initSearch(){
    const input = document.querySelector('#searchInput');
    if(!input){
        return null;

    }
    function getSearchText(){
        return input.value.toLowerCase().trim();
    }

    return {
        getSearchText: getSearchText,
        input: input
    };
}