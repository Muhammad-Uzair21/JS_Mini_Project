const input = document.getElementById('display')

function appendToDisplay(value){
    if(input.value === "Syntax Error"){
        input.value= ""
    }
    input.value += value
}

function clearDisplay(){
    input.value = ""
}

function calculate(){
    try{
    input.value = eval(input.value)
    }
    catch(error){
        input.value = "Syntax Error"
    }
}