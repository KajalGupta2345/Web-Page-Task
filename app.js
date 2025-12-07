
const quotesBox = document.querySelector("#quote");
console.log(quotesBox);

async function quotes(){
   try{
    const res = await fetch("https://api.adviceslip.com/advice");
   const data = await res.json();
   quotesBox.innerHTML = data.slip.advice;
   }catch(err){
    quotesBox.innerHTML = "unable to fetch quotes";
   }   
}

quotes();