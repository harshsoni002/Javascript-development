let h2=document.querySelector("h2");

// function changeColor( color,delay,nextColorChange){
//     setTimeout(()=>{
//         h2.style.color=color;
//    if(nextColorChange) nextColorChange();

//     },delay);
// }

// changeColor("red",1000,()=>{
//     changeColor("orange",1000,()=>{
//         changeColor("green",1000,()=>{
//             changeColor("yellow",1000);        });
//     });
// });

// calling hell to promises 
function changeColor(  color ,delay){
   return new Promise((resolve,reject)=>{
setTimeout(()=>{
h2.style.color=color;
resolve("color changed");
},delay); 
   });
}

changeColor("red",1000)
.then(()=>{
    console.log("color was changed")
    return changeColor("green",1000);

})

.then(()=>{
   console.log("color was changed")
    return changeColor("yellow",1000);  
})
.then(()=>{
   console.log("color was changed")
    return changeColor("blue",1000);  
})
.catch(()=>{
    console.log("error")
});