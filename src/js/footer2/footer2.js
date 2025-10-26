const footer2 = async () => {
  let footer2 = "";
  try {
    let data = await fetch("http://localhost:3000/footer2");
    let res = await data.json();
    footer2 = res.map((item) => {
      return `  
     <div class="foot flex border-l-[0.5px] border-b-[0.5px] border-[#dedfe1]"><img class="mb:m-auto mb:scale-[50%] ds:scale-[80%] ds:m-auto ds:items-center " src="${item.image}" alt="" /></div>
      `;
    });

    document.querySelector(".footer2").innerHTML = footer2.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};

export default footer2;
