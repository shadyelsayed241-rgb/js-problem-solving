// * quistion-1 
// var userName = window.prompt("Enter your user name");

// var userAge = +window.prompt("Enter your age");

// var userBirth = 2026 - userAge;

// console.log(`Hello ${userName}! You are ${userAge} years old and you were born around ${userBirth}`);





// * quistion-2 
// var egy = +window.prompt("Enter your price");

// var usd = 47.22;
// var eur = 54.35;
// var gbp = 61.95;

// var convertUSD = egy / usd;
// var convertEUR = egy / eur;
// var convertGBP = egy / gbp;

// console.log(`${egy.toFixed(2)} EGP = $ ${convertUSD.toFixed(2)} USD, € ${convertEUR.toFixed(2)} EUR, £ ${convertGBP.toFixed(2)} GBP`);






// * quistion-3

// var num = +window.prompt("Enter your number");

// if (num % 2 == 0) {
//     console.log(`${num} is an even number`);
// } else {
//     console.log(`${num} is an odd number`);
// }






// * quistion-4

// var hour = +window.prompt("enter your hour")


// if (hour <= 11) {
//     console.log("Good morning!");

// } else if (hour <= 17){
//     console.log("Good afternoon!");
// } else{
//     console.log("Good evening!");
// }









// * quistion-5
//  var score1 = +window.prompt("enter your first number")
//   var score2 = +window.prompt("enter your second number")
//    var score3 = +window.prompt("enter your third number")
//    var average = (score1+score2+score3)/3
//    if ( average >= 50){
//     console.log( `Average: ${average.toFixed(2)} , Status: Pass `)
//    }else {
//     console.log( `Average: ${average.toFixed(2)} , Status: fail `)
//    }






// * quistion-6
// var num1 = +window.prompt("enter your first number")
// var num2 = +window.prompt("enter your second number")
// var operator = window.prompt("enter your operator")
// switch (operator) {
//     case "+":
//         console.log(`${num1} + ${num2} = ${num1 + num2}`);
//         break;
//     case "-":
//        console.log(`${num1} - ${num2} = ${num1 - num2}`);
//         break;
//     case "*":
//        console.log(`${num1} x ${num2} = ${num1 * num2}`);
//         break;
//     case "/":
//       console.log(`${num1} / ${num2} = ${num1 / num2}`);
//         break;
//     default:
//         console.log("invalid operator");

//         break;
// }



// * quistion-7
// var num = +window.prompt("Enter your number");
// for (var i = 1; i <= 10; i++) {
//     console.log(`${num} x ${i} = ${num * i}`);
// }




// * quistion-8
// for (var i = 1; i <= 10; i++) {
//     if (i % 2 == 0) {
//         console.log(i);
//     }
// }




// * quistion-9
// var result = 1
// for (var i = 1; i <= 5; i++) {
//     result *= i;
// }
// console.log(result);







// * quistion-10
// var n = 0;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);



// * quistion-11
// var num1= +window.prompt("enter your first number")
// var num2= +window.prompt("enter your second number")

// num1= num1+num2

// num2=num1-num2

// num1=num1-num2

// console.log(`After Swapping: num1=${num1}, num2=${num2}`)




// * quistion-12
// var age = +window.prompt("enter your age")
// var hasTicket = window.prompt("Do you have a ticket? yes or no");
// if ( age >=18 || hasTicket == "yes" ) {
//      console.log("Access granted: true");
// }else{
//      console.log("Access granted: false");
// }





// * quistion-13
// var a= +window.prompt("enter your first number")
// var b= +window.prompt("enter your second number")
// var c= +window.prompt("enter your third number")
// if (a > b) {
//     if (a > c) {
//         console.log(`Largest number is: ${a}`);
//     } else {
//         console.log(`Largest number is: ${c}`);
//     }
// } else {
//     if (b > c) {
//         console.log(`Largest number is: ${b}`);
//     } else {
//         console.log(`Largest number is: ${c}`);
//     }
// }



// * quistion-14
// var hours = +window.prompt("Enter your working hours");
// var rate = +window.prompt("Enter your hourly rate");

// var regular;
// var overtime = 0;
// var total;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
// }

// total = regular + overtime;

// console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);




// * quistion-15
// var weight = +window.prompt("Enter weight in kg");
// var height = +window.prompt("Enter height in meters");

// var bmi = weight / (height * height);
// var status;

// if (bmi < 18.5) {
//     status = "Underweight";
// } else if (bmi < 25) {
//     status = "Normal weight";
// } else if (bmi < 30) {
//     status = "Overweight";
// } else {
//     status = "Obese";
// }

// console.log(`BMI: ${bmi.toFixed(2)} - ${status}`);




// * quistion-16
// var amount = +window.prompt("Enter your amount");

// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// var final = amount + tax - discount;

// console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`
// 




// * quistion-17;
// var balance = 500;
// var operation = +window.prompt("1: Balance, 2: Withdraw, 3: Deposit");
// var amount;

// switch (operation) {
//     case 1:
//         console.log(`Your balance is: $${balance}`);
//         break;

//     case 2:
//         amount = +window.prompt("Enter withdrawal amount");

//         if (amount > balance || amount <= 0) {
//             console.log("Invalid amount");
//         } else {
//             balance = balance - amount;
//             console.log(`Withdrew $${amount}. New balance: $${balance}`);
//         }
//         break;

//     case 3:
//         amount = +window.prompt("Enter deposit amount");

//         if (amount > 0) {
//             balance = balance + amount;
//             console.log(`Deposited $${amount}. New balance: $${balance}`);
//         } else {
//             console.log("Invalid amount");
//         }
//         break;

//     default:
//         console.log("Invalid operation");
// }







// * quistion-18

// for (var i = 1; i <= 100; i++) {

//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");

//     } else if (i % 3 == 0) {
//         console.log("Fizz");

//     } else if (i % 5 == 0) {
//         console.log("Buzz");

//     } else {
//         console.log(i);
//     }
// }




// * quistion-19
// var rows = +window.prompt("Enter number of rows");

// for (var i = 1; i <= rows; i++) {

//     var stars = "";

//     for (var x = 1; x <= i; x++) {
//         stars = stars + "*";
//     }

//     console.log(stars);
// }


// * quistion-20
// var num = window.prompt("Enter your number");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }

// console.log(`Sum of digits: ${sum}`);
