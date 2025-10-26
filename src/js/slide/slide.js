const slide = async () => {
  let slide = "";
  try {
    let data = await fetch("http://localhost:3000/slide");
    let res = await data.json();
    slide = res.map((item) => {
      return ` <div class="swiper-slide "><img src="${item.image}" class="mb:h-[183px] mb:rounded-xl sl:h-[400px] ds:h-[300px]"></div>`;
    });

    document.querySelector(".slide-wrapper").innerHTML = slide.join(" ");
    var swiper = new Swiper(".myslide", {
      loop: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        0: {
          slidesPerView: 1.2,
          spaceBetween: 12,
          centeredSlides: true,
        },
        1040: {
          slidesPerView: 1,
          spaceBetween: 0,
          centeredSlides: false,
        },
        1300: {
          slidesPerView: 1,
          spaceBetween: 0,
          centeredSlides: false,
        },
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};
export default slide;
