const burger = document.querySelector('.header__burger-button');
const menu = document.querySelector('.menu-overlay');
const search = document.querySelector('.header__search');
const searchImg = document.querySelector('.header__search-img');



if(search && searchImg) {
    search.onclick = function() {
        search.classList.add('active'); 
    };
    
    searchImg.onclick = function(e) {
        e.stopPropagation();
        if(search.classList.contains('active')) {
            search.classList.remove('active'); 
        }
    };
};

if (burger && menu) { 
    burger.onclick = function() {
        burger.classList.toggle('active');
        menu.classList.toggle('active');
        document.body.classList.toggle('lock');
    };
}
new Swiper(".swiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 80,
    loop: false,
    initialSlide: 1,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    
});

