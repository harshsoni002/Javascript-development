
const prices=[5,23,45,54,33,33,232];

const total=prices.reduce(sum);
console.log(`$${total.toFixed(2)}`);

function sum(accumulator,element){
    return accumulator+element;
}