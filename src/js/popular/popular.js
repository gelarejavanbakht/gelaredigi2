const popular = async () => {
  let popular = "";
  try {
    let data = await fetch("http://localhost:3000/popular");
    let res = await data.json();
    popular = res.map((item) => {
      return `  <div class="swiper-slide  mb:h-[126px] ds:w-[120px] ds:h-[126px]  ">
      <div class="mb:w-[100%] mb:h-[93px] flex mb:content-center  ds:border-l-[1px] border-[#d4d4d4]">
  <img
    class="ds:object-contain ds:h-full m-auto mb:w-[70%]   ds:items-center ds:justify-center  ds:content-center"
    " src="${item.img}" alt="${item.link}" 
  /></div>
     <div class="ds:hidden mb:bg-white mb:h-[28px] mb:w-[100%] mb:rounded-b-xl">
     <h3 class="text-[12px] text-center font-[iran] p-[6px]">${item.text}</h3></div>
</div>`;
    });

    document.querySelector(".popular-wrapper").innerHTML = popular.join(" ");
    var swiper = new Swiper(".mypopular", {
      slidesPerView: 9.5,
      spaceBetween: 6,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        0: {
          slidesPerView: 9.6,

          spaceBetween: 6,
        },
        1040: {
          slidesPerView: 9.5,

          spaceBetween: 6,
        },
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};
export default popular;
