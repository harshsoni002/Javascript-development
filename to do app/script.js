// let todo=[];

// let req = prompt("please enter your request");

// while(true){
//     if(req=="quit"){
//         console.log("quitting  app");
//             break; 
//     }
//     if(req=="list"){
//         console.log("-----------");
//         for(let i=0;i<todo.length;i++){
//             console.log(i,todo[i]);
//         }
//         console.log("-------");
//     }else if(req=="add"){
//    let task=prompt("add the task");
//    todo.push(task);
//    console.log("task added");

//     }else if(req=="delete"){
//         let idx=prompt("please enter index to delete");
//      todo.splice(idx,1);
//      console.log("deleted");
//     }else{
//         console.log("wrong request");
//     }
//     req = prompt("please enter your request");
// }
let btn= document.querySelector("button");
let ul= document.querySelector("ul");
let inp=document.querySelector("input");

btn.addEventListener("click",function(){
    let item=document.createElement("li");
  item.innerText=inp.value;
    let delbtn=document.createElement("button");
    delbtn.innerText="delete";
    delbtn.classList.add("delete")
      
    item.appendChild(delbtn);
    ul.appendChild(item);
    inp.value="";
});

ul.addEventListener("click",function(event){
    if(event.target.nodeName=="BUTTON"){
        let listitem=event.target.parentElement;
        listitem.remove();
    }

});
// let del=document.querySelector(".delete");
// for (del of dels){
//     del.addEventListener("click",function(){
//      let par=this.parentElement;
//      par.remove();
//     });


// }