

function calculateEvenOrOdd(number) {
    if (number % 2 === 0) {
        return "The number is even";
    } else {
        return "The number is odd";
    }
}

function calculatePersonsAge(age) {
    if (age > 18) {
        return "The person is an adult";
    } else if (age >= 13 && age <= 18) {
        return "The person is a teenager";
    } else {
        return "The person is a child";
    }
}

function validateUserLogin(userName, password){
    let validUserName = "Chideraakude";
    let validPassword = 1234;

    if (userName === validUserName && password === validPassword){
        return "Login Successful!";
    }else{
        return "Incorrect Login Details";
    }
}

function isNumberPositive_Negative_Or_Zero(number){
    if (number < 0 ){
        return "This is a negative number";

    }else if (number > 0){
        return "This is a positive number";

    }else{
        return "Zero";
    }

}

function printNumber_From_One_To_Hundrend(number){

    let numbers = [];

    for (let count = 1; count <= 10; count++) {
        numbers.push(count);
    }

    return numbers;

}

function objectsOfBooks(){

    const book = {
        title: "Half of a yellow sun",
        author: "Chimamanda Adichie",
        year: 1995,
        genre: "Historical Fiction"

    };

    return book;


}

function objectsOfCountry() {
    const country = {
        name: "Nigeria",
        capital: "FCT",
        population: "200M"
    };

    for (let key in country) {
        console.log(key + ": " + country[key]);
    };

    return country;
}

function greetUser(name){
    return "Hello " + name;
}

function checkDayOfTheWeek(day){
    switch (day.toLowerCase()){

        case "monday":
        case "tuesday":
        case "wednesday":
        case "thursday":
        case "friday":
            return "Weekday";
            

        case "saturday":
        case "sunday":
            return "Weekend";
            

        default:
            return "Invalid!!";


    }


}

function studentsScore(studentScore) {
    if (studentScore >= 70) {
        return "A";
    } else if (studentScore >= 60 && studentScore <= 69) {
        return "B";
    } else if (studentScore >= 50 && studentScore <= 59) {
        return "C";
    } else if (studentScore >= 40 && studentScore <= 49) {
        return "D";
    } else {
        return "F";
    }
}

function twoObjectsAsOne (){
    const personal = {
        name: "Kemi",
        age: 27
    }
    const professional ={
        role: "Designer",
        company: "TechCorp",
    }

    const mergedObjects = {...personal, ...professional}

    return mergedObjects;
}

function destructureAnObject(){
    const employee = {
        name: "Dapo",
        role: "Engineer",
        salary: 50000,
        department: "Tech"
    }

    const { name, salary} = employee;

    return employee;
}

function trafficLight(light){
    if (light == "Red"){
        return "Stop";
    }else if (light == "Yellow"){
        return "Get Ready";
    }else{
        return "Go!";
    }
}

function convertHourToMinute(hours){
    return hours * 60
}

function ternaryOperator(age){
    return age >= 18 ? "Access Granted" : "Access Denied"
}

function sumOfTwoNumbers(a, b){
    let result = a + b;
}

function objectOfStudentNames(){
    const student ={
        name: "Chinedu",
        age: 22,
        course: "Computer Science"
    }

    const {name} = student;

    return student;
}

function objectOfCars(){
    return {
        brand: "Toyota",
        model: "Camry",
        available: true
    }

   
}

function objectOfEmployee(){
    const employeee ={
        name: "Dapo",
        salary: 50000,
        role: "Engineer"
    }

    const {salary} = employeee;

    return employeee;
}

function objectOfUser(){
    const user ={
        name: "Amaka",
        age: 25,
        country: "Nigeria"
    }

    const {name, age} = user;

    return user;
}

function objectOfBankUser(){
    const account ={
        accountName: "David",
        accountBalance: 500
    }

    return {
        ...account,
        status: account.accountBalance < 1000 ? "Low Balance" : "Sufficient Balance"
    };

   
}

function objectOfUsers(){
    const user ={
        userName: "Admin",
        password: "12345",
    }

    delete user.password

    return user;
}

function objectOfPhone(){
    const phone ={
        brand: "Samsun",
        battery: 75,
    }

    const {battery} = phone

    return phone;
}

function objectOfOrder(){
    const order ={
        id: 1,
        status: "pending"
    }

    order.status = "delivered!"

    return order
}


module.exports = {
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
};