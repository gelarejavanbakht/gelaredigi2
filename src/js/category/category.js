const category = async () => {
  let category = "";
  try {
    let data = await fetch("http://localhost:3000/category");
    let res = await data.json();
    category = res.map((item) => {
      return `   <div class="swiper-slide w-[118px] h-[130px]  ">
      <img class="rounded-full mb:w-[63%] sl:w-[63%] ds:w-[63%]  mb:m-auto mb:mt-[10px] ds:mr-[20px] " src="${item.image}" />
      <h1 class="mt-[12px] mb:text-[10px] text-[12px] text-center font-[iran]">${item.name}</h1>
      </div>`;
    });

    document.querySelector(".category-wrapper").innerHTML = category.join(" ");
    var swiper = new Swiper(".mycategory", {
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        0: {
          slidesPerView: 6,
          grid: {
            rows: 2,
          },
          spaceBetween: 9,
        },
        1040: {
          slidesPerView: 6.5,
          grid: {
            rows: 2,
          },
          spaceBetween: 30,
        },
        1300: {
          slidesPerView: 7.5,
          grid: {
            rows: 2,
          },
          spaceBetween: 30,
        },
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};
export default category;
