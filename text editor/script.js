let inp=document.querySelector("#t");
let p=document.querySelector("p");
inp.addEventListener("input",function(){
 p.innerText=inp.value;
});