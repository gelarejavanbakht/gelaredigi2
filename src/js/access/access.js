const access = async () => {
  let access = "";
  try {
    let data = await fetch("http://localhost:3000/access");
    let res = await data.json();
    access = res.map((item) => {
      return `<div class="mb:w-[63px] mb:h-[63px] ds:w-[82px] ds:h-[120px] m-auto"><img src="${item.image} " class="mb:w-[52px] ds:w-[52px] m-auto  ds:mt-[24px]"><h1 class="mb:text-[10px] ds:text-[12px] text-center mt-[6px] font-[iran]" >${item.name}</h1></div>`;
    });

    document.querySelector(".access-slid").innerHTML = access.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default access;
