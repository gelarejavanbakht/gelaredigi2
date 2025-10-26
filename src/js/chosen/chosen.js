const chosen = async () => {
  let chosen = "";
  try {
    let data = await fetch("http://localhost:3000/chosen");
    let res = await data.json();
    chosen = res.map((item, index) => {
      return `  <div
          class=" border-b-[0.1px] border-[#e0e0e2]  ${
            index == 5
              ? "border-l-[0px] "
              : index == 11
              ? "border-l-[0px] "
              : index == 17
              ? "border-l-[0px] "
              : " border-l-[1px]"
          }">
          
          <img src="${item.img}" class="w-[150px] h-[150px] m-auto"/>
          <div class="grid grid-cols-3">

          <div class=" w-[36px] h-[21px] bg-[#d32f2f] rounded-4xl mr-[10px] mt-[20px]"><p class="font-[iran] text-[13px]  text-white  text-center  font-medium mt-[3px]">${
            item.cent
          }</p></div>
            <span class=" mt-[20px] m-auto">${item.price}</span>
            
             <img class="m-auto mt-[20px] scale-[150%]" src="${
               item.svg
             }" class=""/>
            
          </div>
 
          <h1 class="font-[iran]  text-[#88888863] line-through text-center text-[14px] 
           ">${item.pastprice}</h1>
        </div>`;
    });

    document.querySelector(".chosens").innerHTML = chosen.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default chosen;
