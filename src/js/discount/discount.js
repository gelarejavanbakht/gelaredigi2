const discount = async () => {
  let discount = "";
  try {
    let data = await fetch("http://localhost:3000/discount");
    let res = await data.json();

    discount = res.map((item) => {
      return ` <img class=" mb:w-full mb:h-[176px] mb:m-auto  ds:w-full ds:h-full  rounded-2xl mb:object-cover ds:object-fill" src="${item.image}">`;
    });

    document.querySelector(".discount-wrapper").innerHTML = discount.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default discount;
