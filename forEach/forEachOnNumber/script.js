
let numbers=[1,2,3,4,5];

numbers.forEach(sqr);

numbers.forEach(tri);

numbers.forEach(double);

numbers.forEach(display);

function double(element,index,array){
    array[index]=element*2;

}

function tri(element,index,array){
    array[index]=element*3
    
}
function sqr( element,index,array){
    array[index]=Math.pow(element,2);

}

function display(element){
    console.log(element);
}