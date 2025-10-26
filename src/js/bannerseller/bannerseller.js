const bannerseller = async () => {
  let bannerseller = "";
  try {
    let data = await fetch("http://localhost:3000/bannerseller");
    let res = await data.json();
    bannerseller = res.map((item) => {
      return ` <img class=" mb:h-[76px] mb:w-[100%] mb:object-cover mb:rounded-xl" src="${item.image}">`;
    });

    document.querySelector(".banner2").innerHTML = bannerseller.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default bannerseller;
