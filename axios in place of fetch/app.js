let button = document.querySelector("#btn");

button.addEventListener("click", async () => {
    let fact = await getFacts();
    document.querySelector("#result").innerText = fact;
});

 let btn =document.querySelector("#dg");

 btn.addEventListener("click", async ()=>{
let link=await getImage();
 let img=document.querySelector("#image");


  img.setAttribute("src",link);

 });
 let url="https://catfact.ninja/fact";
 let url2="https://dog.ceo/api/breeds/image/random";
async function getFacts() {
    try {
        let res = await axios.get(url);
        return res.data.fact;
    } catch (err) {
        console.log(err);
        return "No fact found";
    }
};

async function getImage() {
    try{
        let resp=await axios.get(url2);
        return resp.data.message;
        
    }catch(err){
        console.log(err);
        return" no image found"
    }
    
}

