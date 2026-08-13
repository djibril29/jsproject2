function filterArray(array, condition) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        if (condition(array[i])) {
            result.push(array[i]);
        }
    }

    return result;
}
const inputArray = [1, 2, 3, 4, 5];
const evenNumber = filterArray(inputArray, (num) => num % 2 === 0);
console.log(evenNumber);