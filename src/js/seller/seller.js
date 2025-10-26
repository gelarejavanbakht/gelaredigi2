const seller = async () => {
  let seller = "";
  try {
    let data = await fetch("http://localhost:3000/seller");
    let res = await data.json();
    seller = res.map((item) => {
      return `   <div class="swiper-slide mb:w-[661px] mb:h-[50px] ds:w-[333px] ds:h-[107px]  grid grid-cols-6   content-center bordmb">
              <img src="${item.image}" class="mb:col-span-1 ds:col-span-2 scale-[66%]"/>
             <span class="mb:text-white mb:text-[15px] mb:p-0.5 ds:text-[#19bfd3] font-extrabold mb:col-span-1 ds:text-2xl font-[iran] spanmb">${item.id}</span>
           <p class="text-[12px] mb:col-span-4 ds:col-span-3 px-[10px] font-[iran] text-neutral-700">${item.text}</p>
           <hr class="ds:col-start-4 ds:col-end-7 ds:decoration-black hds"/>
           </div>`;
    });

    document.querySelector(".seller-wrapper").innerHTML = seller.join(" ");
    var swiper = new Swiper(".myseller", {
      slidesPerView: 4,
      grid: {
        rows: 3,
      },
      spaceBetween: 6,
      breakpoints: {
        0: {
          slidesPerView: 1.5,
          grid: {
            rows: 3,
          },
          spaceBetween: 6,
        },
        1040: {
          slidesPerView: 4,
          grid: {
            rows: 3,
          },
          spaceBetween: 6,
          navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          },
        },
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};
export default seller;
