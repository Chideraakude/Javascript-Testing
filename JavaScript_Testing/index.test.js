// const {sum, subtract} = require("./index");

const calculate = require("./index");

const {sum, subtract} = calculate

test("that my installation works", () => {
    expect(1).toBe(1);
});


test("add two numbers", () => {
    // Arrange, Act, Assert
    let firstNumber = 3
    let secondNumber = 5

    let sum = firstNumber + secondNumber

    expect(sum).toBe(8);
});

test("subtract two numbers", () => {
    // Arrange, Act, Assert
    let firstNumber = 13
    let secondNumber = 5

    let answer = subtract(firstNumber, secondNumber)

    expect(answer).toBe(8);
});