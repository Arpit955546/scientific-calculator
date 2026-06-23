
const display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        let exp = display.value;

        exp = exp.replace(/sin\((.*?)\)/g,function(match,x){
            return Math.sin(Number(x)*Math.PI/180);
        });

        exp = exp.replace(/cos\((.*?)\)/g,function(match,x){
            return Math.cos(Number(x)*Math.PI/180);
        });

        exp = exp.replace(/tan\((.*?)\)/g,function(match,x){
            return Math.tan(Number(x)*Math.PI/180);
        });

        exp = exp.replace(/log\((.*?)\)/g,function(match,x){
            return Math.log10(Number(x));
        });

        exp = exp.replace(/sqrt\((.*?)\)/g,function(match,x){
            return Math.sqrt(Number(x));
        });

        display.value = Function('"use strict";return (' + exp + ')')();

    }
    catch{
        display.value = "Error";
    }

}
