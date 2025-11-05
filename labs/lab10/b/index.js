let one=document.getElementById("num1")
let two=document.getElementById("num2")
let out=document.getElementById("output")

function doAdd(){
    output.innerHTML=String(Number(one.value)+Number(two.value));
}

function doMin(){
    output.innerHTML=String(Number(one.value)-Number(two.value));
}

function doMul(){
    output.innerHTML=String(Number(one.value)*Number(two.value));
}

function doDiv(){
    output.innerHTML=String(Number(one.value)/Number(two.value));
}