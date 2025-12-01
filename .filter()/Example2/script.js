

const ages=[16,17,18,20,60];

const adults=ages.filter(isAdult);
console.log(adults);

const child=ages.filter(isChild);
console.log(child);
function isAdult(element){
    return element>=18;
}

function isChild(element){
    return element<18;
}