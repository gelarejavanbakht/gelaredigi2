const digital2mb = async () => {
  let digital2mb = "";
  try {
    let data = await fetch("http://localhost:3000/digital2");
    let res = await data.json();
    digital2mb = res.map((item) => {
      return `  <div
              class="swiper-slide mb:w-[139px] mb:h-[248px] border-[1px] border-gray-300 mt-[px] rounded-xl grid grid-rows-3">
               <img class="rounded-t-xl w-full h-[50%] " src="${item.img}" alt="" />
            <p class="font-[iran] text-[11px] h-[23%] px-[3px] break-words  -tracking-widest text-gray-700 p-1.5 mt-4">${item.text}</p>
            <div class="h-[20%]  items-center flex">
            <span class="font-[iran] text-[14px] font-bold px-[6px] text-[#2b2b2b]" >${item.price}</span>
             <img class="w-[16px] h-[16px] " src="./image/amazing/tooman.svg"/>
            </div>
            </div>`;
    });

    document.querySelector(".digital2mb-wrapper").innerHTML =
      digital2mb.join(" ");
    var swiper = new Swiper(".mydigital2mb", {
      slidesPerView: 6,
      spaceBetween: 6,
    });
  } catch (error) {
    console.log(error.message);
  }
};
export default digital2mb;
