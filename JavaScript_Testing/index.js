
// function calculate(params) {


//     return {
//         sum:(numberOne, numberTwo) => numberOne + numberTwo,
//         subtract: (numberOne, numberTwo) => numberOne - numberTwo
//     }

// }

function sum(a,b){
    let result = a + b;
    return result
}

function subtract(a,b){
    return a - b
}

// module.exports = calculate()
module.exports = {sum, subtract}