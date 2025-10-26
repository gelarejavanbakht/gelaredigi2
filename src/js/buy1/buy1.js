const buy1 = async () => {
  let buy1 = "";
  try {
    let data = await fetch("http://localhost:3000/buy1");
    let res = await data.json();
    buy1 = res.map((item) => {
      return ` <img class="   w-full h-full rounded-2xl mb:m-auto mb:mt-[18px] " src="${item.image}">`;
    });

    document.querySelector(".buy1-wrapper").innerHTML = buy1.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default buy1;
