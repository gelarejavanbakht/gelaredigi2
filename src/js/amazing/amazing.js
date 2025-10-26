const amazing = async () => {
  let amazing = "";
  try {
    let data = await fetch("http://localhost:3000/amazing");
    let res = await data.json();
    if (window.innerWidth <= 1040) {
      res = res.slice(1);
    }

    amazing = res.map((item, index) => {
      const isFirstSlide = index === 0 && window.innerWidth > 1040;
      return ` <div class="swiper-slide mb:w-[130px] mb:h-[230px]  ds:mt-[10px] ds:h-[245px] flex ${
        isFirstSlide ? "ds:bg-[#e0324e] " : " bg-white "
      } ">
   
   <div class="ds:h-[147px] ds:mt-[12px]">
      <img class=" ds:m-auto mb:w-[103px] mb:h-[103px] ds:w-[90%] ds:h-[93%] shrink-0" src="${
        item.image
      }  " />
    </div>
    <div class="ds:h-[40px]">
      <h3 class="mb:text-[10px] ds:text-[12px] text-[#62666d] text-right mb:pr-[3px] ds:pr-[9px] ds:pl-[9px] truncate -tracking-tighter 
      font-[iran] mb:mt-[20px]">${item.text}</h3>
    </div>
    <div class="h-[33px] flex justify-between">
     ${
       !isFirstSlide
         ? `<div class="ds:font-[iran] mb:w-[30px] mb:h-[15px] ds:w-[33px] ds:h-[20px] bg-[#d32f2f] rounded-4xl mr-[9px] mt-[10px]  "> 
    <p class="mb:text-[10px] ds:text-[12px] text-white mb:mr-[6px] ds:mr-[4px] ds:mt-[2px]">${item.sale}</p></div>`
         : ""
     }
      <span class="text-[14px] font-[iran] text-center mt-[10px] ">${
        item.price
      }</span>
       <img class="${
         isFirstSlide
           ? "w-[69px] h-[69px] m-auto "
           : "mb:scale-[40%] ds:scale-[60%] "
       }" src="${item.svg}" />
    </div>
    <div class="mb:h-[60px] ds:h-[34px] mb:mt-[10px] mb:font-bold font-[iran]  text-[#88888863] line-through text-center ds:text-[14px] ds:mr-[40px]"><span>${
      item.pastprice
    }</span></div>
</div>`;
    });
    document.querySelector(".amazing-wrapper").innerHTML = amazing.join(" ");

    var swiper = new Swiper(".myamazing", {
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        0: {
          slidesPerView: 2.2,
          spaceBetween: 3,
        },
        1040: {
          slidesPerView: 6.5,
          spaceBetween: 5,
        },
        1300: {
          slidesPerView: 8.2,
          spaceBetween: 5,
        },
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};
export default amazing;
amazing();
window.addEventListener("resize", amazing);
