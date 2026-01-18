
// Navbar JS Start
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');
const closeBtn = document.getElementById('closeBtn');

menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
closeBtn.addEventListener('click', () => {
    navLinks.classList.remove('active');
});
// Navbar JS End


  // Review Slider JS Start

  var swiper = new Swiper(".mySwiper", {
    // slidesPerView: 1,
    // spaceBetween: 10,
    loop: true,
    autoplay: {
        delay: 6500,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        640: {
            slidesPerView: 1,

        },
        768: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    },
});
// Review Slider JS End
