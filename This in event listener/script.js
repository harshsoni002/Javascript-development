let btn=document.querySelector("#myButton");
let h1=document.querySelector("h1");
let p=document.querySelector("p");

    function changeColor(){
      this.style.backgroundColor="red";
      console.log("hello");
    }
    btn.addEventListener("click",changeColor);
    p.addEventListener("click",changeColor);
    h1.addEventListener("click",changeColor);