async function getData(){
 const URL = "https://raw.githubusercontent.com/MrSunshyne/mauritius-dataset-electricity/refs/heads/main/data/power-outages.latest.json";
let result = await fetch(URL);
let json = await result.json();
return json;

}

function extractFuture(obj){
    return obj["future"]
}

function addToDom (outage){
    const output = document.getElementById("output");
    

    let from = outage.from;
    const tpl = `
        <div class="border">
            <div class="text-center font-medium">${outage.date}</div>
           <div class="flex justify-between">
              <div>locality</div>
              <div>district</div>
            </div>  
            <div class="flex justify-between">
              <div>from</div>
              <div>to</div>
            </div>
        </div>
    `
    output.innerHTML += tpl
}

function clearOutput (){
    const output = document.getElementById("output");
    output.innerHTML = "";
}
async function initialize(){
    const result = await getData();
    const future = extractFuture(result);
    clearOutput();

    for (let index =0; index < future.length; index++){
        const outage = future[index];
        addToDom("outage");
    }

    console.log(future);
}


document.addEventListener("DOMContentLoaded", initialize)