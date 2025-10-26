const read = async () => {
  let read = "";
  try {
    let data = await fetch("http://localhost:3000/read");
    let res = await data.json();
    read = res.map((item) => {
      return `  <div class="w-[324px] ds:h-[277px] rounded-xl border-[1px] border-[#e0e0e2] swiper-slide grid grid-rows-2">
        <img class="rounded-t-xl ds:w-[326px] ds:h-[200px] m-auto" src="${item.img}"/>
        <p class="text-[12px]  px-4  py-2 text-ellipsis font-[iran]">${item.text}</p>
      </div> `;
    });

    document.querySelector(".read-wrapper").innerHTML = read.join(" ");
    var swiper = new Swiper(".myread", {
      breakpoints: {
        0: {
          slidesPerView: 2,
          spaceBetween: 12,
        },
        1040: {
          slidesPerView: 4,
          spaceBetween: 12,
        },
      },
    });
  } catch (error) {
    console.log(error.message);
  }
};
export default read;
