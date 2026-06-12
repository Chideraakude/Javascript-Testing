const {
      calculateEvenOrOdd, 
      calculatePersonsAge, 
      validateUserLogin, 
      isNumberPositive_Negative_Or_Zero, 
      printNumber_From_One_To_Hundrend,
      objectsOfBooks,
      objectsOfCountry,
      greetUser,
      checkDayOfTheWeek,
      studentsScore,
      twoObjectsAsOne,
      destructureAnObject,
      trafficLight,
      convertHourToMinute,
      ternaryOperator,
      sumOfTwoNumbers,
      objectOfStudentNames,
      objectOfCars,
      objectOfEmployee,
      objectOfUser,
      objectOfBankUser,
      objectOfUsers,
      objectOfPhone,
      objectOfOrder
      
    } = require("./improvemeTask");

test("Check if number is even or odd", () => {
    expect(calculateEvenOrOdd(4)).toBe("The number is even");
    expect(calculateEvenOrOdd(7)).toBe("The number is odd");
});

test("Check if person is an adult, teenager, or child", () => {
    expect(calculatePersonsAge(25)).toBe("The person is an adult");
    expect(calculatePersonsAge(15)).toBe("The person is a teenager");
    expect(calculatePersonsAge(10)).toBe("The person is a child");
});

test("Check that username and password are correct", ()=> {
    expect(validateUserLogin("Chideraakude", 1234)).toBe("Login Successful!")
});

test("Check if number is a positive, negative number or zero", ()=>{
    expect(isNumberPositive_Negative_Or_Zero(-10)).toBe("This is a negative number");
    expect(isNumberPositive_Negative_Or_Zero(10)).toBe("This is a positive number");
    expect(isNumberPositive_Negative_Or_Zero(0)).toBe("Zero");

});

test("Check if number prints one to ten", () => {
    expect(printNumber_From_One_To_Hundrend()).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test("Check that the object book has the correct properties and values", () => {
    const book = objectsOfBooks();

    expect(book.title).toBe("Half of a yellow sun");
    expect(book.author).toBe("Chimamanda Adichie");
    expect(book.year).toBe(1995);
    expect(book.genre).toBe("Historical Fiction");
});

test("Check that you can my code can print all keys and values in the object", () =>{
    const country = objectsOfCountry();

    expect(country.name).toBe("Nigeria");
    expect(country.capital).toBe("FCT");
    expect(country.population).toBe("200M");
});

test("Check that user accepts a name", ()=>{
  expect(greetUser("Chidera")).toBe("Hello Chidera");

});

test("Check Day of the week", () => {
    expect(checkDayOfTheWeek("Monday")).toBe("Weekday");
    expect(checkDayOfTheWeek("Tuesday")).toBe("Weekday");
    expect(checkDayOfTheWeek("Wednesday")).toBe("Weekday");
    expect(checkDayOfTheWeek("Thursday")).toBe("Weekday");
    expect(checkDayOfTheWeek("Friday")).toBe("Weekday");
    expect(checkDayOfTheWeek("Saturday")).toBe("Weekend");
    expect(checkDayOfTheWeek("Sunday")).toBe("Weekend");
});

test("Check Student Grades of the week", () => {
    expect(studentsScore(70)).toBe("A");
    expect(studentsScore(60)).toBe("B");
    expect(studentsScore(50)).toBe("C");
    expect(studentsScore(40)).toBe("D");
    expect(studentsScore(30)).toBe("F");
});

test("Check that two objects can be mered as one", ()=>{
    const mergedObjects = twoObjectsAsOne();

    expect(mergedObjects.name).toBe("Kemi");
    expect(mergedObjects.age).toBe(27);
    expect(mergedObjects.role).toBe("Designer");
    expect(mergedObjects.company).toBe("TechCorp");

});

test("Check that an object can be destructured", ()=>{
    const employee = destructureAnObject();

    expect(employee.name).toBe("Dapo");
    expect(employee.salary).toBe(50000);

});

test("Check that traffic light works correctly", () => {
    expect(trafficLight("Red")).toBe("Stop");
    expect(trafficLight("Yellow")).toBe("Get Ready");
    expect(trafficLight("Green")).toBe("Go!");

});

test("Check that hour can be converted to minutes", ()=>{
    expect(convertHourToMinute(2)).toBe(120);
});

test ("Check that the ternary operator works", ()=>{
    expect(ternaryOperator(18)).toBe("Access Granted");
});

test("Check sum of two numbers", ()=>{
    let a = 3
    let b = 5

    let result = a + b

    expect(result).toBe(8);

});

test("Check that an object can be destructured", ()=>{
    const student = objectOfStudentNames();

    expect(student.name).toBe("Chinedu");
});

test ("Check that the car is available", ()=>{
    const cars = objectOfCars();
    expect(cars.available).toBe(true);
});

test("Check that an object can be destructured", ()=>{
    const employeee = objectOfEmployee();

    expect(employeee.salary).toBe(50000);
});

test("Check that an object can be destructured", ()=>{
    const user = objectOfUser();

    expect(user.name).toBe("Amaka");
    expect(user.age).toBe(25);
});

test("Check that an object can check account balance", ()=>{
    const account = objectOfBankUser();

    expect(account.status).toBe("Low Balance");
    expect(account.accountBalance).toBe(500);
});

test("Check that an object can check remove password", ()=>{
    const user = objectOfUsers();

    expect(user.userName).toBe("Admin");
});

test("Check that an object can check battery percentage", ()=>{
    const phone = objectOfPhone();

    expect(phone.battery).toBe(75);
});

test("Check that an object can check battery percentage", ()=>{
    const order = objectOfOrder();

    expect(order.status).toBe("delivered!");
});

