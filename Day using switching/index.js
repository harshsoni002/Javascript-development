  let  showday =document.getElementById("showday");
 let btn=document.getElementById("btn");
 let dy=document.getElementById("dy");


btn.onclick=function(){
    
let day=Number(dy.value);

switch(day){
case 1:
       showday.textContent= "it is monday";
    break;
    case 2:
        showday.textContent="it is tuesday";
    break;
    case 3:
    showday.textContent="it is wednesday";
    break;
    case 4:
        showday.textContent="it is thursday";
    break;
    case 5:
        showday.textContent="it is friday";
    break;
    case 6:
        showday.textContent="it is saturday";
    break;
    case 7:
        showday.textContent="it is sunday";
    break;
    default:
            showday.textContent=(`${day} is not a day`);
 break;
}
};