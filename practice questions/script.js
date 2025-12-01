 
 //Strings
 
 // Q.1
// let num =10;
// if(num%10===0){
//     console.log("Good");
// }else{
//     console.log("Bad")
// }

//Q.2
// let name1  =prompt("Enter the Name");
// let age=  prompt("Enter your Age");

// alert(`My name is ${name1}. I am ${age} years old `);

//Q.3
// let quater=1;
// switch(quater){
//     case 1:
//         console.log("Jaunuary , February ,march");
//         break;
//     case 2:
//         console.log("April,May,June");
//         break;
//     case 3:
//         console.log("July,August,September")  ;
//         break;
//     case 4:
//         console.log("October,November,December");
//       break;
//     default:
//         console.log("Wrong input");
//         break;  
// }

 //Q.4
// let str="Applge";

// if((str[0]==="A"||str[0]==="a" )&& str.length>5){
//  console.log("golden word");

// }else{
//     console.log("Not a golden word");
// }

//Q.5
// let a=10;
// let b=1;
// let c=9;

// if(a>b&&a>c){
//     console.log(`greater number is ${a}`);

// }else if(b>a&&b>c){
//     console.log(`the greater number is ${b}`);
// }else if (c>a&&c>b){
//     console.log(`the greater number is${c}`);
// }else{
//     console.log("you input wrong number ");
// }

//Q.6
// let num=1232345;
// let num2=12324;

// if(num%10===num2%10){
//     console.log(`number 1 last digit ${num%10} is equal to  number 2 last digit ${num2%10}`);

// }
// else{
//     console.log("last digit is not equals ");
// }

// ARRAY QUESTIONS 

//Q.1

// let arr=[3,2,1,0,4,-1,-2];
//   for(i=0;i<=arr.length;i++){
//     if(arr[i]>=0){
//       console.log(arr[i]);
//     }
//   }

//Q.2
// let arr=[3,2,1,0,4,-1,-2];
//  let n=6;
//   let arr1=arr.slice(0, arr.length-1);
//   console.log(arr1);


//Q.3
// let str=prompt("Enter the string");

// if(str.length==0){
//     console.log("the string is  empty");

// }else{
//     console.log("the string is not empty");
// }

//Q.4
//  let str="Hello vivek";
//  str[3];
//  if(str[3]==str[3].toUpperCase()){
//     console.log("in upper case");
//  }else{
//     console.log("in lower case");
//  }

//Q.5
//  let str = prompt("enter the string");

//  console.log(`original string ${str}`);
//  console.log(`trimed string is ${str.trim()}`);

//Q.6
// let arr=["harsh",8,6,54,2,33,23];

// if(arr.indexOf(54) != -1){
//     console.log("element exist");
// }
// else{
//     console.log("element does not exist");
// }
  

//part 4 
//Q.1
// let arr =[1,2,3,4,5,6,2,3];
// let num=2;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]==num){
//           let d =  arr.splice(i,1);
//             console.log(d);
//         }

//     }
// console.log("refreshed array is:",arr);

//Q.2
// let num=287152;
//  let copy=num;
// let count=0;

// while(copy>0){
//     count++;
//     copy=Math.floor(copy/10);
// }
// console.log(count);

//Q.3
// let num = 287152;
// let  copy =num;
// let sum =0;

//  while(copy>0){
//      digit=copy%10;
//      sum=sum+digit;
//      copy=Math.floor(copy/10);

//  }
//  console.log("sum of the digits is :",sum);

//Q.4 factorial 
// let num = prompt("enter the number to to get the factorial of that number");
// num=Number(num);
//  let fact =1;
// for(let i=1;i<=num;i++){
//     fact=fact*i;
// }
// console.log(fact);

//Q.5  largest in the array

// let arr=[1,2,3,4,5,6,7,8,9,10];

// let largest =0;
// for(let i=0;i<arr.length;i++){
//     if(largest<arr[i]){
//         largest=arr[i];
//     }
// }
// console.log(" largest number is:",largest);