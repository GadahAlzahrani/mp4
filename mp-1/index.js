let one = document.getElementById("one")
let two = document.getElementById("two")
let output = document.getElementById("output")

function doAdd() {

    let ans = Number(one.value) + Number (two.value);
    changeClr(ans);


}

function doMin(){
    let ans = Number(one.value) - Number (two.value);
    changeClr(ans);
}

function doMul(){
    let ans = Number(one.value) * Number (two.value);
    changeClr(ans);
}

function doDiv(){
    let ans = (Number(one.value)) / (Number (two.value));
    changeClr(ans);
}

function doPow(){
    let ans = 1;
    for (let i=0;i<Number(two.value); i=i+1){
        ans =  Number(one.value)*ans;
    }
    changeClr(ans);
}


function doClear(){
    one.value="";
    two.value="";
    output.innerHTML="";
}

function changeClr(ans){
    if(ans<0){
        output.style.color="red";
    }
    else{
        output.style.color="black";
    }

    output.innerHTML=String(ans);
}