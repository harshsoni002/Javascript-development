

const numbers=[1,2,3,4,5,6];

const sqr=numbers.map((element)=>Math.pow(element,2));
const cube=numbers.map((element)=>Math.pow(element,3));
const evenNo=numbers.filter((element)=>element%2===0);
const oddNo=numbers.filter((element)=>element%2!==0);
const total=numbers.reduce((accumulator,element)=>accumulator+element);
console.log(sqr);
console.log(cube);
console.log(evenNo);
console.log(oddNo);
console.log(total);