const discountt = async () => {
  let discountt = "";
  try {
    let data = await fetch("http://localhost:3000/discountt");
    let res = await data.json();
    discountt = res.map((item) => {
      return ` <img class=" mb:w-full mb:h-[176px] mb:m-auto ds:w-full ds:h-full  rounded-2xl mb:object-cover ds:object-fill" src="${item.image}">`;
    });

    document.querySelector(".discountt-wrapper").innerHTML =
      discountt.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default discountt;
