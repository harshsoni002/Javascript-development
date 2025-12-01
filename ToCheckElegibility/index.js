const ip=document.getElementById("ip");
const btn=document.getElementById("btn");
const myp=document.getElementById("myp");

let age;
btn.onclick=function(){
    age=ip.value;
    age=Number(age);
if(age>=100){
    myp.textContent=`you are too old to enter this site,`;
}
else if(age==0){
  myp.textContent  =`yor are just born`;
}
else if(age>=18){
    myp.textContent=`you are old enough to enter this site`;
}
else if(age<0){
    myp.textContent= `your age can't below 0`;
}
else{
    myp.textContent=`you must be 18+ to enter this site`;
}
}