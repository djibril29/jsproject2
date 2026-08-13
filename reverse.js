function reverse(string) {
     let reversedString = '';
     for (let i = string.length - 1; i >= 0; i--) {
         reversedString += string[i];
     }
     return reversedString;      
    
}

const inputString = "Hello, World!";
const outputString = reverse(inputString);
console.log(outputString);