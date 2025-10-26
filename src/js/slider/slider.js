const slider = async () => {
  let slider = "";
  try {
    let data = await fetch("http://localhost:3000/slider");
    let res = await data.json();
    slider = res.map((item) => {
      return ` <div class=" flex  flex-wrap swiper-slide shrink-0">
      <div class="mb:w-[69px] mb:h-[69px] ds:w-[76px] ds:h-[76px] 
      mt-[18%] rounded-full overflow-hidden outline-2 outline-offset-3 outline-[#b46da9] shrink-0">
          <img src="${item.image}"  class="object-cover ">
        </div>
          <div class="mb:w-[69px] mb:h-[69px] w-[80px] h-[80px] ">
            <h1 class="font-[iran] mb:text-[10px] ds:text-[12px]  ds:leading-[23px] mt-[9px] text-[#494949]">${item.name}</h1>
          </div>
      </div>`;
    });

    document.querySelector(".slider-wrapper").innerHTML = slider.join(" ");
    var swiper = new Swiper(".mySwiper", {
      slidesPerView: "auto",

      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};
export default slider;
