let input=document.getElementById("age");
let container=document.getElementById("container");
let output=document.getElementById("output");



function check(){

    input=Number(input.value)

    if(isNaN(input)){
        container.style.visibility="hidden";
        output.innerHTML="Only numbers are allowed.";
    }

    else if(input<0){
        container.style.visibility="hidden";
        output.innerHTML="Negative numbers are not accepted";
    }

    else if(input%1 !== 0){
        container.style.visibility="hidden";
        output.innerHTML="Decimal numbers are not accepted";
    }
    else if(input>17 && input<=120){
        container.style.visibility="visible";
        output.style.visibility="hidden";

    }
    else {
        container.style.visibility="hidden";
        output.innerHTML="You may not see the content.";

    }



}