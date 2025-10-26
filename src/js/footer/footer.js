const footer = async () => {
  let footer = "";
  try {
    let data = await fetch("http://localhost:3000/footer");
    let res = await data.json();
    footer = res.map((item) => {
      return `  
        <a href="" class="mb:hidden ds:grid ds:grid-cols-1 ds:grid-rows-2 ds:m-auto">
          <img class="ds:m-auto" src="${item.img}" alt="" />
          <p class="ds:text-[12px] ds:font-[iran]">${item.text}</p>
        </a>
      `;
    });

    document.querySelector(".footer-wrapper").innerHTML = footer.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};

export default footer;
