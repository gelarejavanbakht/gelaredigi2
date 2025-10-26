const digital2 = async () => {
  try {
    let data = await fetch("http://localhost:3000/digital2");
    let res = await data.json();
    let groups = [];
    for (let i = 0; i < res.length; i += 4) {
      groups.push(res.slice(i, i + 4));
    }
    const titles = [
      { title: "ساعت هوشمند", subtitle: "بر اساس سلیقه شما", link: "#" },
      {
        title: "هدفون، هدست و هندزفری",
        subtitle: "بر اساس سلیقه شما",
        link: "#",
      },
      { title: "گوشی موبایل", subtitle: "بر اساس سلیقه شما", link: "#" },
      { title: "کیف و کاور گوشی", subtitle: "بر اساس سلیقه شما", link: "#" },
    ];

    let digital2Html = groups
      .map(
        (group, idx) => `
      <div class="flex flex-col  items-center  bg-white  w-[24%]  grid-bord">
        <h3 class="font-bold text-base text-center mb-1 mt-[10px] font-[iran]">${
          titles[idx]?.title || ""
        }</h3>
        <span class="text-xs text-gray-500 mb-3 font-[iran]">${
          titles[idx]?.subtitle || ""
        }</span>
        <div class="relative grid grid-cols-2 grid-rows-2  mt-[10px]bg-emerald-900">
  ${group
    .map(
      (item) => `<img src="${item.img}" class=" object-contain grid-img p-3" />`
    )
    .join("")}
</div>

        <a href="${
          titles[idx]?.link || "#"
        }" class="text-cyan-600 text-sm font-bold hover:underline font-[iran] m-auto ">
        مشاهده </a>
     
      </div>
    `
      )
      .join("");

    document.querySelector(".digital2-wrapper").innerHTML = `
      <div class="flex flex-row justify-center items-stretch w-full">
        ${digital2Html}
      </div>
    `;
  } catch (error) {
    console.log(error.message);
  }
};
export default digital2;
