const upperSet="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerSet='abcdefghijklmnopqrstuvwxyz';
const symbolSet='!@#$%^&*()_+';
const numberSet = '1234567890';

let passBox= document.getElementById('passBox');
let totalChar= document.getElementById('total-char');
let upperCase = document.getElementById('upper-case');
let lowerCase= document.getElementById('lower-case');
let numberCase= document.getElementById('number');
let symbolCase= document.getElementById('symbol');


function getRandomData(dataset){

    return dataset[Math.floor(Math.random()* dataset.length)]

    

}

function generatePassword(password=""){

    if(upperCase.checked){
        password += getRandomData(upperSet);
        
    }
    if(lowerCase.checked){
        password += getRandomData(lowerSet);
        
    }
    if(numberCase.checked){
        password += getRandomData(numberSet);
        
    }
    if(symbolCase.checked){
        password += getRandomData(symbolSet);
        
    }
    if(password.length < totalChar.value){
        return generatePassword(password)
    }
    passBox.innerText=(truncateString(password,totalChar.value))

}


document.getElementById('btn').addEventListener('click',
    function(){
     generatePassword()
    }
)

function truncateString(str , num){

    if(str.length > num ) {

        let subStr = str.substring(0,num);
        return subStr;
    }
    else {
        return str ;
    }

}




