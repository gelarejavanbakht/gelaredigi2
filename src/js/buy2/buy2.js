const buy2 = async () => {
  let buy2 = "";
  try {
    let data = await fetch("http://localhost:3000/buy2");
    let res = await data.json();
    buy2 = res.map((item) => {
      return ` <img class="ds:w-full ds:h-full rounded-2xl " src="${item.image}">`;
    });

    document.querySelector(".buy2-wrapper").innerHTML = buy2.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default buy2;
