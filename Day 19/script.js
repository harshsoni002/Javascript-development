//Q.1

// let arr=[1,3,4,4,2,6,8,5];
// let num=1;
// function getNumber(arr,num){
//     for(let i=0;i<=arr.length;i++){
//         if(arr[i]>num){
//             console.log(arr[i]);
//         }
//     }
//   return 0;
// }
// getNumber(arr,num);

// Q.2

// let  str="abcdabcdefsa";
// function uniqueElements(str){
//     let ans="";
//     for(let i=0;i<str.length;i++){
//         let currentElement=str[i];
//         if(ans.indexOf(currentElement)==-1){
//             ans+=currentElement;
//         }
//     }
//       console.log(ans);
// return 0;
// }
// uniqueElements(str);

// Q.3

let city=["Australia", "Germany", "United States of America"];

function largestString(city){
    let ansIndex=0;
    for(let i=0;i<city.length;i++){
        let anslength =city[ansIndex].length;
        let currentLength=city[i].length;
        if(currentLength>anslength){
          ansIndex=i;
        }
    }
    console.log( city[ansIndex]); 
}
largestString(city);
