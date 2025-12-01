const check=document.getElementById("check");
const visa=document.getElementById("visa");
const MasterCard  = document.getElementById("MasterCard");
const Paypal=document.getElementById("Paypal");
 
const myp1=document.getElementById("myp1");
const myp2=document.getElementById("myp2");

const btn=document.getElementById("btn");


btn.onclick=function(){
    if(check.checked){
        myp1.textContent=`you are suscribed`;
    }
    else{
        myp1.textContent=`you are not suscribed`;
    }

    if(visa.checked){
        myp2.textContent=`you are selected the visa method to payment`;
    }
    else if(MasterCard.checked){
        myp2.textContent=`you are selected the MasterCard method to payment`;
    }
    else if(Paypal.checked){
        myp2.textContent=`you are selected the Paypal method to payment`;

    }

    else {
        myp2.textContent=`please select a method to make the payment`;
        
    }
}