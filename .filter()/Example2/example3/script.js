

const words=["apple","banana","orange","coconut","kiwi"];

const shortWords=words.filter(getShortwords);
console.log(shortWords);

const longWords=words.filter(getLongWors);
console.log(longWords);

function getShortwords(element){
    return element.length<=6;
}

function getLongWors(element){
    return element.length>6;
}