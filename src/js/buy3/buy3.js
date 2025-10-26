const buy3 = async () => {
  let buy3 = "";
  try {
    let data = await fetch("http://localhost:3000/buy2");
    let res = await data.json();
    buy3 = res.map((item) => {
      return ` <img class="mb:w-full mb:h-full rounded-2xl " src="${item.image}">`;
    });

    document.querySelector(".buy3-wrapper").innerHTML = buy3.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default buy3;
