const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let pass1El = document.getElementById("pass1")
let pass2El = document.getElementById("pass2")

let randomPasswords = []

function genPas(){
    
    for(let i = 0; i < 2; i++){
        randomPasswords.push(getRandomPassword())
    }
    
    pass1El.textContent = randomPasswords[0]
    pass2El.textContent = randomPasswords[1]
    
    randomPasswords = []
}

function genRanChar(){
    let randIndex = Math.floor(Math.random() * characters.length)
    return characters[randIndex];
}

function getRandomPassword() {
    let password =""
    for (let i = 0; i < 15; i++){
        password += genRanChar()
    }
    return password
}

console.log(getRandomPassword())




