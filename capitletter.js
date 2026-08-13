function capitalizeFirstLetter(string) {
    const firsLetter = string.slice(0, 1).toUpperCase();
    const restOfString = string.slice(1);
    return firsLetter + restOfString;
}
const inputString = "javascript";
const outputString = capitalizeFirstLetter(inputString);
console.log(outputString);