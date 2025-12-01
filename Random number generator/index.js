// random number genrator

// let randomNum=Math.random();
// console.log(randomNum);

// const min=50;
// const max=100;

// let randomNum= Math.floor(Math.random()*(max-min))+min;
// console.log(randomNum);

const myb=document.getElementById("myb");
const myl=document.getElementById("myl");
const my2=document.getElementById("my2");
const my3=document.getElementById("my3");
const my4=document.getElementById("my4");

let randomNum1;
let randomNum2;
let randomNum3;
let randomNum4;


const min=1;
const max=6;
myb.onclick=function(){
    randomNum1=Math.floor(Math.random()*max)+min;
     randomNum2=Math.floor(Math.random()*max)+min;
      randomNum3=Math.floor(Math.random()*max)+min;
          randomNum4=Math.floor(Math.random()*max)+min;

 myl.textContent=randomNum1;
  my2.textContent=randomNum2;
 my3.textContent=randomNum3;
  my4.textContent=randomNum4;


}