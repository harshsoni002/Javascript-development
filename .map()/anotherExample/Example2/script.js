

const dates=["2024-1-10","2025-2-20","2026-3-30"];

const Fdates=dates.map(FormatedDate);
console.log(Fdates);
function FormatedDate(element){
    const parts=element.split("-");
    return`${parts[1]}/${parts[2]}/${parts[0]}`;
}

