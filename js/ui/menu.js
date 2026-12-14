export function initMenu(){

    const menuToggle = document.querySelector('#menuToggle');
    const navbarNav = document.querySelector('.navbar__nav');

    if (!menuToggle || !navbarNav){
        return;
    }

    menuToggle.addEventListener('click', function(){

        navbarNav.classList.toggle('active');

        const isOpen = navbarNav.classList.contains('active');

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute('aria-expanded', isOpen);

    });
}