const input=document.getElementById("word")

function reverse(str){
    return str.split("").reverse().join("")
}
function check(){
    const value = input.value

    const reverseString = reverse(value)

    if ( reverseString === value) {
        alert(`${value} is a PALINDROME`)
    } else {
        alert(`${value} is not a PALINDROME`) 
    }

    input.value = ""
} 