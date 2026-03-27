// 6. Make use of alerts in your new/existing HTML & CSS
// project.
// document.getElementById("click").addEventListener("click" ,function () {
//     alert("Try again:")
// })
// 7. Practice placement of <script></script> element in
// following sections of your project in exercise 6:
// a. Head
// b. Body (before your page’s HTML)
// c. Body (inside your page’s HTML)
// d. Body (after your page’s HTML)
// Ans-7
// c
// VARIABLES FOR STRINGS cp-2
// 1. Declare a variable called username.
// let username;
// 2. Declare a variable called myName & assign to it a string
// that represents your Full Name.
// let myName = "muhammadhammad"
// 3. Write script to
// a) Declare a JS variable, titled message.
// b) Assign “Hello World” to variable message
// c) Display the message in alert box.
// let variable;
// let hello = "hello world"
// alert("This is alert box:")
// 4. Write a script to save student’s bio data in JS variables and
// show the data in alert boxes.
// alert("Jhone duo")
// alert("15 years old")
// alert("certificat web development")
// 5. Write a script to display the following alert using one JS
// variable:
// let display = "hello"
// alert(display)
// 6. Declare a variable called email and assign to it a string that
// represents your Email Address(e.g. example@example.com).
// Show the blow mentioned message in an alert box.(Hint: use
// string concatenation)
// let email = "thsi is my email: hammad123@gmail.com"
// alert(email)
// 7. Declare a variable called book & give it the value “A
// smarter way to learn JavaScript”. Display the following
// message in an alert box:
// let call = "i am leranimg web development\na smater way to leran javascript: ";
// alert(call)
// 9. Store following string in a variable and show in alert and
// browser through JS
// let store = ""
// alert(store)
// VARIABLES FOR NUMBERS cp- 3
// 1. Declare a variable called age & assign to it your age. Show
// your age in an alert box.
// let age = "15 years old "
// alert(age)
// 3. Declare a variable called birthYear & assign to it your
// birth year. Show the following message in your browser:
// let age = "my age is 18 "
// document.write ("that is ",age)
// 4. A visitor visits an online clothing store
// www.xyzClothing.com . Write a script to store in variables
// the following information:
// a. Visitor’s name
// b. Product title
// c. Quantity i.e. how many products a visitor wants to
// order
// Show the following message in your browser: “John
// Doe ordered 5 T-shirt(s) on XYZ Clothing store”.
// let name = prompt("enter tha name :")
// let product = prompt("enter tha buy product:")
// let quntity= prompt("enter tha quntity:")
// document.write(name,product,quntity)
// 1. Declare 3 variables in one statement.
// a ,b,c = "10","10","9"
// 2. Declare 5 legal & 5 illegal variable names.
// legal
// ali,usman,umaar,number,istrue
// illegal
// var let const 123 Ali
// 3. Display this in your browser
// a) A heading stating “Rules for naming JS variables”
// b) Variable names can only contain ______, ______,
// ______ and ______.
// For example $my_1stVariable
// c) Variables must begin with a ______, ______ or
// _____. For example $name, _name or name
// d) Variable names are case _________
// e) Variable names should not be JS _________
// b:aliUmar:$umar:usman123:ali_Raza
// c:ali
// d:let const var
// MATH EXPRESSIONScp-5
// 1. Write a program that take two numbers & add them in a
// new variable. Show the result in your browser.
// let sum1= 5;
// let sum2= 7;
// let result = sum1 +sum2
// document.write(sum1,sum2,result)
// 2. Repeat task1 for subtraction, multiplication, division &
// modulus.
// let sum4= 5;
// let sum5= 7;
// let result_1 = sum4 -sum4
// document.write(sum5,sum4,result_1)
// let sum6= 5;
// let sum7= 7;
// let result_2 = sum6 %sum7
// document.write(sum6,sum7,result_2)
// let sum8= 5;
// let sum9= 7;
// let result_3 = sum8 *sum9
// document.write(sum8,sum9,result_3)
// let sum10= 5;
// let sum11= 7;
// let result_4 = sum10 *sum11
// document.write(sum10,sum11,result_4)
// 3. Do the following using JS Mathematic Expressions
// a. Declare a variable.
// b. Show the value of variable in your browser like “Value
// after variable declaration is: ??”.
// c. Initialize the variable with some number.
// d. Show the value of variable in your browser like “Initial
// value: 5”.
// e. Increment the variable.
// f. Show the value of variable in your browser like “Value
// after increment is: 6”.
// g. Add 7 to the variable.
// h. Show the value of variable in your browser like “Value
// after addition is: 13”.
// i. Decrement the variable.
// j. Show the value of variable in your browser like “Value
// after decrement is: 12”.
// k. Show the remainder after dividing the variable’s value
// by 3.
// l. Output : “The remainder is : 0”.
// let variable;
// variable = 6
// // document.write(variable)
// let result= variable+ 7;
// document.write(result)
// result--;
// document.write(result)
// let devide= result / 3 ;
// document.write(devide)
// let modulas = devide % 2;
// document.write(modulas)
// 4. Cost of one movie ticket is 600 PKR. Write a script to
// store
// ticket price in a variable & calculate the cost of buying 5
// tickets
// to a movie.
// let ticket = 600;
// let buying = 5;
// let result = ticket * buying;
// document.write(result,"pk")
// 5. Write a script to display multiplication table of any
// number in your browser.
// let table = 5;
// let result = 1;
// for (let i = 1; i <= 10; i++) {
//     result = table * i;
//     console.log(`${table} x ${i} = ${result}`);
// }
// 6. The Temperature Converter: It’s hot out! Let’s make a
// converter based on the steps here.
// a. Store a Celsius temperature into a variable.
// b. Convert it to Fahrenheit & output “NNoC is NNoF”.
// c. Now store a Fahrenheit temperature into a variable.
// d. Convert it to Celsius & output “NNoF is NNoC”.
// let cel = 24;
// let fah = 55;
// let cel_1 = ((fah - 32) * 5) / 9;
// let fah_1 = (cel * 9) / 5 + 32;
// console.log(`${fah}F is ${cel_1.toFixed(0)}c`);
// console.log(`${cel}c is ${fah_1.toFixed(0)}f`);
// 7. Write a program to implement checkout process of a
// shopping cart system for an e-commerce website. Store
// the following in variables
// a. Price of item 1
// b. Price of item 2
// c. Ordered quantity of item 1
// d. Ordered Quantity of item 2
// e. Shipping charges
// Compute the total cost & show the receipt in your browser.
// let price = 200;
// let items = 300;
// let order = 5;
// let new_Quntity = 5;
// let shipping_Charges = 100;
// let total = price * order + items * new_Quntity + shipping_Charges;
// document.write(total);
// 8. Store total marks & marks obtained by a student in 2
// variables. Compute the percentage & show the result in
// your browser
// let marks = 550;
// let total_marks = 1100;
// let result = marks * 100 /total_marks;
// document.write(`mark ${marks}total marks ${total_marks} result ${result}Percentage`)
// 9. Assume we have 10 US dollars & 25 Saudi Riyals. Write a
// script to convert the total currency to Pakistani Rupees.
// Perform all calculations in a single expression.
// (Exchange rates : 1 US Dollar = 104.80 Pakistani Rupee
// and 1 Saudi Riyal = 28 Pakistani Rupee)
// let us = 104.8;
// let sudia = 28;
// let pakistani = us * 10 + sudia * 25 ;
// console.log(pakistani)
// 10. Write a program to initialize a variable with some
// number and do arithmetic in following sequence:
// a. Add 5
// b. Multiply by 10
// c. Divide the result by 2
// Perform all calculations in a single expression
// let calculatear = () => {
//   let user = +prompt("Enter tha number");
//   let user_2 = +prompt("Enter tha number2:");
//   let result;
//   let expression = prompt("*,+,-,%,/");
//   if (expression === "+") {
//     result = user + user_2;
//     return result;
//   } else if (expression === "-") {
//     result = user - user_2;
//     return result;
//   } else if (expression === "/") {
//     result = user / user_2;
//     return result;
//   } else if (expression === "*") {
//     result = user * user_2;
//     return result;
//   } else if (expression === "%") {
//     result = user % user_2;
//     return result;
//   } else {
//     console.log("Your expreesion is valid:");
//   }
// };
// console.log(calculatear());
// 11. The Age Calculator: Forgot how old someone is?
// Calculate it!
// a. Store the current year in a variable.
// b. Store their birth year in a variable.
// c. Calculate their 2 possible ages based on the stored
// values.
// let year = 2025;
// let birth_Age = 1998;
// let result = year % birth_Age;
// console.log(result);
// 13. The Lifetime Supply Calculator: Ever wonder how
// much a “lifetime supply” of your favorite snack is?
// Wonder no more.
// a. Store your favorite snack into a variable
// b. Store your current age into a variable.
// c. Store a maximum age into a variable.
// d. Store an estimated amount per day (as a number).
// e. Calculate how many would you eat total for the rest of
// your life.
// Output the result to the screen like so: “You will need
// NNNN to last you until the ripe old age of NN”.
// let snack = "banana";
// let age = 18;
// let max_Age = 60;
// let snack_Day = 7;
// let total = max_Age - age;
// let total_1 = total * snack_Day * 365;
// console.log(`${total} ${total_1} ${max_Age}`);
// 1. Write a program to take a number in a variable, do the
// required arithmetic to display the following result in your
// browser:
// let value = 10;
// ++value;
// document.write(value)
// value++;
// document.write(value);
// --value;
// document.write(value);
// value--;
// document.write(value);
// 2. What will be the output in variables a, b & result after
// execution of the following script:
// let a = 2;
// let b = 1;
// let result = --a - --b + ++b + b--;
// document.write(result)
// 3. Write a program that takes input a name from user &
// greet the user.
// let user = prompt("enter tah name:")
// console.log(`hello ${user} welcome`);
// 5. Write a program to take input a number from user &
// display it’s multiplication table on your browser. If user
// does not enter a new number, multiplication table of 5
// should be displayed by default.
// let user = +prompt("enter tha number:");
// let number = 5;
// let result = 1;
// for (let i = 1; i <= 10; i++) {
//   if (user > 0) {
//     console.log(`${user} x ${i} = ${result} `);
//   } else {
//     console.log(`${number} x ${i} = ${result}`);
//   }
// }
// let use1 = prompt("Enter tha subject1:");
// let use2 = prompt("Enter tha subject2:");
// let use3 = prompt("Enter tha subject3:");
// let userMarks1 = +prompt("Enter tah marks 1 of !st subject:");
// let userMarks2 = +prompt("Enter tah marks 1 of !st subject:");
// let userMarks3 = +prompt("Enter tah marks 1 of !st subject:");
// let totalMarks = 100;
// let percentage1 = (userMarks1 * 100) / totalMarks;
// let percentage2 = (userMarks2 * 100) / totalMarks;
// let percentage3 = (userMarks3 * 100) / totalMarks;
// // main result for last lien
// let finalResult1 = totalMarks * 3;
// let finalResult2 = userMarks1 + userMarks2 + userMarks3;
// let finalResult3 = percentage1 + percentage2 + percentage3 ;
// let finalResult4 = (finalResult3 * 100) / finalResult1;
// console.log(
//   `${use1} User First Subject ${userMarks1} User marks ${percentage1.toFixed(
//     2
//   )}% User1 percentage `
// );
// console.log(
//   `${use2} User secon Subject ${userMarks2} User marks ${percentage2.toFixed(
//     2
//   )}% User2 percentage `
// );
// console.log(
//   `${use3} User three Subject ${userMarks3} User marks ${percentage3.toFixed(
//     2
//   )}% User3 percentage `
// );
// console.log(
//   `Tha full Total marks ${finalResult1}  Tha full User Total obtained Marks  ${finalResult2}   Tha Full total Percentage Of users ${finalResult4.toFixed(
//     2
//   )}%   `
// );
// USER INPUT & CONDITIONAL

// STATEMENT chp = 9 -11
// 1. Write a program to take “city” name as input from user. If
// user enters “Karachi”, welcome the user like this:
// “Welcome to city of lights”
// let user = prompt("Enter tha city:")
// if (user === "karachi") {
//   console.log("wlcome to tha",user);
// }
// 2. Write a program to take “gender” as input from user. If the
// user is male, give the message: Good Morning Sir. If the
// user is female, give the message: Good Morning Ma’am.
// let user = prompt("Enter tah gender");
// if (user ==="male") {
//   console.log("good morning tha sir  ",user);
// }
// else{
//   console.log("good morning tha  mam ",user);
// }
// 3. Write a program to take input color of road traffic signal
// from the user & show the message according to this table:
// let user = prompt("Enter tah color of signal:");
// if (user === "red ") {
//   console.log("must top");
// } else if (user === "yellow") {
//   console.log("ready to move");
// } else {
//   console.log("move now");
// }
// 4. Write a program to take input remaining fuel in car (in
//   litres) from user. If the current fuel is less than 0.25litres,
//   show the message “Please refill the fuel in your car”
// let user = prompt("Enter tha fuel:")
// if (user < 0.25) {
//   console.log("tha refil tha fuel in your car");
// // }
// 7. Guess game:
// Store a secret number (ranging from 1 to 10) in a variable.
// Prompt user to guess the secret number.
// a. If user guesses the same number, show “Bingo! Correct
// answer”.
// b. If the guessed number +1 is the secret number, show
// “Close enough to the correct answer”.
// let user = prompt("Enter tha Gues number:");
// let number = 10;
// let maniNumber = +1;
// if (user == number) {
//   alert("“Bingo! Correct answer”.");
// } else {
//   alert("Close enough to the correct answer");
// }
// let user = prompt("enter tha numebr:");
// if (user % 3 === 0) {
//   alert("Yor number is " + user + " dasible by 3");
// } else {
//   alert("Yor number is not dasible by 3");
// }
// 1. Write a program that takes a character (number or string)
// in a variable & checks whether the given input is a
// number, uppercase letter or lower case letter. (Hint: ASCII
// codes:- A=65, Z=90, a=97, z=122).
// let userInput = prompt("Enter a character:");
// if (userInput.length !== 1) {
//   console.log("Please enter only a single character:");
// } else {
//   let asciiValue = userInput.charCodeAt(0);

//   if (asciiValue >= 48 && asciiValue <= 57) {
//     console.log(`That is a number: ${userInput}`);
//   } else if (asciiValue >= 65 && asciiValue <= 90) {
//     console.log(`That is an uppercase letter: ${userInput}`);
//   } else if (asciiValue >= 97 && asciiValue <= 122) {
//     console.log(`That is a lowercase letter: ${userInput}`);
//   } else {
//     console.log(`This is not a number and not a letter.`);
//   }
// }
// 2. Write a JavaScript program that accept two integers and
// display the larger. Also show if the two integers are equal.
// let user1 = +prompt("Enter tha number:");
// let user2 = +prompt("Enter tha number:");
// if (user1 === user2) {
//   console.log(`Tha number is equal:${user1}`);
// } else if (user1 > user2) {
//   console.log(`THA number is larger for Frist user ${user1}`);
// } else {
//   console.log(`Tha larger number is Second user ${user2}`);
// }
// 3. Write a program that takes input a number from user &
// state whether the number is positive, negative or zero.
// let user1 = +prompt("Enter tha number:");
// if (user1 === 0) {
//   console.log("The number is Zero.");
// } else if (user1 > 0) {
//   console.log(`The number is Positive: ${user1}`);
// } else {
//   console.log(`The number is Negative: ${user1}`);
// }
// 4. Write a program that takes a character (i.e. string of
//   length 1) and returns true if it is a vowel, false otherwise
// let user1 = prompt("Enter tha string:");
// let vowel = ["a", "e", "i", "o", "u"];
// for (let i = 0; i < vowel.length; i++) {
//   if (user1 === vowel[i] && user1.length === 1) {
//     console.log(`true it is a vowel`);
//     break;
//   } else {
//     console.log(`False`);
//     break;
//   }
// // }
// 5. Write a program that
// a. Store correct password in a JS variable.
// b. Asks user to enter his/her password
// c. Validate the two passwords:
// i. Check if user has entered password. If not, then
// give message “ Please enter your password”
// ii. Check if both passwords are same. If they are
// same, show message “Correct! The password you
// entered matches the original password”. Show
// “Incorrect password” otherwise.
// let user = +prompt("Enter tha password:");
// let password = 12344;
// let newPassword = 2222;
// if (user === password || user === newPassword) {
//   console.log(`Correct! The password`);
// } else {
//   console.log(`“Incorrect Please enter your password`);
// }
// 6. This if/else statement does not work. Try to fix it:
// var greeting;
// var hour = 13;
// if (hour < 18) {
// greeting = "Good day";
// else
// greeting = "Good evening";
// }
// var greeting;
// var hour = 13;
// if (hour < 18) {
//   greeting = "Good day";
// } else {
//   greeting = "Good evening";
// }
// 7. Write a program that takes time as input from user in 24
// hours clock format like: 1900 = 7pm. Implement the
// following case using if, else & else if statements
// function hours(user) {
//   if (user >= 0 && user <= 12) {
//     console.log(`good morning`);
//   } else if (user >= 12 && user <= 17) {
//     console.log(`good afternone`);
//   } else if (user >= 17 && user <= 21) {
//     console.log(`Good evening`);
//   } else {
//     console.log(`Good night`);
//   }
// }
// let mainResult = hours(12);
// ARRAYS
// 1. Declare an empty array using JS literal notation to store
// student names in future.
// let array = [];
// 2. Declare an empty array using JS object notation to store
// student names in future.
// let student = ["usman"];
// 3. Declare and initialize a strings array.
// 4. Declare and initialize a numbers array.
// 5. Declare and initialize a boolean array.
// 6. Declare and initialize a mixed array.
// let array = ["usman"]
// let number  = [23]
// let bolen = [true]
// let mix =["usman",34,true]
// 7. Declare and Initialize an array and store available
// education qualifications in Pakistan (e.g. SSC, HSC, BCS,
// BS, BCOM, MS, M. Phil., PhD). Show the listed
// qualifications in your browser like:
// let education = ["SSC", "HSC", "BSC", "BS", "BCOM", "MS", "M", "PHIL", "PHD"];
// console.log(education);
// 8. Write a program to store 3 student names in an array.Take
// another array to store score of these three students.
// Assume that total marks are 500 for each student, display
// the scores & percentages of students like:
// let student = ["usman", "ali", "umar"];
// let score = [200, 400, 222];
// let total = 500;
// let result_1 = (score[0] * 100) / total;
// let result_2 = (score[1] * 100) / total;
// let result_3 = (score[2] * 100) / total;
// console.log(`${student[0]}, ${score[0]}, ${result_1}%`);
// console.log(`${student[2]}, ${score[1]}, ${result_2}%`);
// console.log(`${student[1]}, ${score[2]}, ${result_3.toFixed(0)}%`);

document.write("hello");

// const newArr = [];

// const thirdArr = new Set();
// const arr1 = [1, 2, 1, 4, 4, 5, 5, 5, 6, 9];
// arr1.map((item, i) => {
//   for (let j = i + 1; j < arr1.length; j++) {
//     if (arr1[i] + arr1[j] === 10) {
//       newArr.push([arr1[i], arr1[j]]);
//       thirdArr.add(`[${arr1[i]},${arr1[j]}]`);
//     }
//   }
// });
// console.log(newArr);
// console.log(thirdArr);

// newArr.map((item, i) => {
//   if (i + 1 < newArr.length) {
//     if (item[0] != newArr[i + 1][0] && item[1] != newArr[i + 1][1]) {
//       thirdArr.push(item);
//     }
//   }
// });

// console.log(thirdArr)
// console.log(thirdArr.length)

// const arr = [1, 2, 1, 4, 4, 5, 5, 5, 6, 9];
// const allPairs = [];

// for (let i = 0; i < arr.length; i++) {
//   for (let j = i + 1; j < arr.length; j++) { // check all pairs without repeating the same element
//     if (arr[i] + arr[j] === 10) {
//       allPairs.push([arr[i], arr[j]]);
//     }
//   }
// }

// console.log(allPairs);
// console.log("Total pairs:", allPairs.length);

// const arr1 = [1, 2, 1, 4, 4, 5, 5, 5, 6, 9];
// const result = [];

// for (let i = 0; i < arr1.length; i++) {
//   for (let j = i + 1; j < arr1.length; j++) {
//     if (arr1[i] + arr1[j] === 10) {
//       result.push([arr1[i], arr1[j]]);
//     }
//   }
// }

// console.log(result);
// console.log("Total pairs:", result.length);

// const arr1 = [1, 2, 1, 4, 4, 5, 5, 5, 6, 9];
// const result = [];
// const arraySet = new Set();
// for (let i = 0; i < arr1.length; i++) {
//   for (let j = i + 1; j < arr1.length; j++) {
//     if (arr1[i] + arr1[j] === 10) {
//       result.push([arr1[i], arr1[j]]);
//       arraySet.add(`[${arr1[i]},${arr1[j]}]`);
//     }
//   }
// }
// console.log(result);
// console.log(arraySet);
// console.log(result.length);
// const number = 7;
// if (number % 2 === 0) {
//   console.log("even", number);
// } else {
//   console.log("odd", number);
// }
// for (let i = 0; i <= 100; i++) {
//   console.log(i * 3);
// }
// const arr = [10, 5, 20, 8];
// const A = Math.max(...arr);
// console.log(A);

// const string = "I love JavaScript";
// const word = string.split(" ");
// console.log(word.length);

// let count = 0;
// for (let i = 0; i <= 10; i++) {
//   count = i;
// }
// console.log(count);
// const result = [];
// let store = 2;
// let count = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] === store) {
//     store = arr[i];
//     count++;
//   }
// }
// // console.log(count);

// const arr = [1, 2, 2, 3, 4, 4];
// let result = [];

// for (let i = 0; i < arr.length; i++) {
//   let d = false;

//   for (let j = 0; j < result.length; j++) {
//     if (arr[i] === result[j]) {
//       d = true;
//       break;
//     }
//   }

//   if (!d) {
//     result.push(arr[i]);
//   }
// }
// console.log(result);

// const arr = [1, 2, 2, 3, 4, 4, 4];
// let count = {};

// for (let i = 0; i < arr.length; i++) {
//   let d = false;

//   for (let key in count) {
//     if (parseInt(key) === arr[i]) {
//       d = true;
//       count[key]++;
//       break;
//     }
//   }

//   if (!d) {
//     count[arr[i]] = 1;
//   }
// }
// console.log(count);

// let result = 1;
// for (let i = 1; i <= 5; i++) {
//   result *= i;
// }
// console.log(result);

// let vowels = "javascript";
// let count = 0;
// let result = [];
// let array = ["a", "e", "i", "o", "u"];
// for (let i = 0; i < vowels.length; i++) {
//   for (let j = 0; j < array.length; j++) {
//     if (vowels[i] === array[j]) {
//       count++;
//       result.push(vowels[i]);
//     }
//   }
// }
// console.log(result);
// console.log(count)
// const arr = [20, 30, 10, 5];

// let add = 0;
// const filterFuc = (arr) => {
//   for (let i = 0; i < arr.length; i++) {
//     let m = false;
//     if (arr[i] <= add) {
//       m = true;
//       break;
//     }
//     if (!m) {
//       add = arr[i];
//     }
//   }
// };
// filterFuc([20, 30, 10, 5]);

// const filterFuc = (arr) => {
//   for (let i = 0; i < arr.length; i++) {
//     let m = false;
//     if (arr[i] <= add) {
//       m = true;
//       break;
//     }
//     if (!m) {
//       add = arr[i];
//     }
//   }
// };

// filterFuc([20, 30, 10, 5]);

// const filterFucs = (arr) => {
//   let secondHighest = -Infinity;

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < add && arr[i] > secondHighest) {
//       secondHighest = arr[i];
//     }
//   }

//   return secondHighest;
// };

// let mon = filterFucs([20, 30, 10, 5]);
// console.log(add, mon);

// let s = "madam";
// let check = false;

// for (let i = 0; i < s.length; i++) {
//   if (s[i] === s[s.length - 1 - i]) {
//     check = true;
//     break;
//   }
// }
// console.log(check);

// let arr = [1, 2, 4, 5];
// let missing = -1;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] !== i + 1) {
//     missing = i + 1;
//     break;
//   }
// }

// console.log(missing);

// let arr = [1, 2, 4, 5];
// let result = [];
// for (let i = arr.length - 1; i >= 0; i--) {
//   result.push(arr[i]);
// }
// console.log(result);

// let arr = [1, 2, 1, 4, 4, 5, 5, 5, 6, 9];
// let check = [];
// let one = [];
// let two = [];
// for (let i = 0; i < arr.length; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] + arr[j] === 10) {
//       let pair = [arr[i], arr[j]];
//       check.push(pair);
//       one.push(pair[0]);
//       two.push(pair[1]);
//     }
//   }
// }
// // console.log(check);
// // console.log(one);
// // console.log(two);

// let sum1 = [];
// for (let i = 0; i < one.length; i++) {
//   let k = false;

//   for (let j = 0; j < sum1.length; j++) {
//     if (one[i] === sum1[j]) {
//       k = true;
//       break;
//     }
//   }

//   if (!k) {
//     sum1.push(one[i]);
//   }
// }
// // console.log(sum1);

// let sum2 = [];
// for (let i = 0; i < two.length; i++) {
//   let k = false;

//   for (let j = 0; j < sum2.length; j++) {
//     if (two[i] === sum2[j]) {
//       k = true;
//       break;
//     }
//   }

//   if (!k) {
//     sum2.push(two[i]);
//   }
// }
// // console.log(sum2);

// let finalResult = [];
// for (let i = 0; i < sum1.length; i++) {
//   for (let j = 0; j < sum2.length; j++) {
//     if (sum1[i] + sum2[j] == 10) {
//       finalResult.push([sum1[i], sum2[j]]);
//     }
//   }
// }

// console.log(check);
// console.log(finalResult);

// let str = "aabbcddee";
// let counter = {};
// let next;
// for (let i = 0; i < str.length; i++) {
//   counter[str[i]] = (counter[str[i]] || 0) + 1;
// }

// for (let j = 0; j < str.length; j++) {
//   if (counter[str[j]] === 1) {
//     next = str[j];
//     break;
//   }
// }

// console.log(next, counter);
// const arr1 = [1, 3, 5];
// const arr2 = [2, 4, 6];

// let result = [];

// for (let i = 0; i < arr1.length; i++) {
//   for (let j = 0; j < arr2.length; j++) {
//     if (arr1[i] < arr2[j]) {
//       result.push(arr1[i], arr2[j]);
//       break;
//     }
//   }
// }

// console.log(result);

// let str = "I am learning javascript interview questions";

// let words = str.split(" ");
// let add = "";

// for (let i = 0; i < words.length; i++) {
//   let k = false;
//   if (words[i].length < add.length) {
//     k = true;
//     break;
//   }
//   if (!k) {
//     add = words[i];
//   }
// }
// console.log(words);
// console.log(add);

// function findMedianSortedArrays(nums1, nums2) {
//   // nums1: sorted array
//   // nums2: sorted array
//   let sortedArray = [...nums1, ...nums2].sort((a, b) => a - b);

//   // Step 1: total length nikaalo
//   let total_length = sortedArray.length;

//   let median = 0;

//   if (total_length % 2 === 0) {
//     // Step 3: median ke liye middle element(s) identify karo
//     const mid1 = sortedArray[total_length / 2 - 1];
//     const mid2 = sortedArray[total_length / 2];
//     median = (mid1 + mid2) / 2;
//   } else {
//     // Step 2: check karo total even hai ya odd
//     median = sortedArray[Math.floor(total_length / 2)];
//   }

//   // Step 4: median return karo

//   return median;
// }

// const result = findMedianSortedArrays([1, 3], [2]); // 2
// console.log(result);

// const resultNew = findMedianSortedArrays([1, 2], [3, 4]); // 2.30
// console.log(resultNew);
// let nums = ;
// let target = 9;
// function twoSum(nums, target) {
//   let result = [];
//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       if (nums[i] + nums[j] === target) {
//         let chech1 = nums.indexOf(nums[i]);
//         let chech2 = nums.indexOf(nums[j]);
//         result.push(chech1, chech2);
//         return result;
//       }
//     }
//   }
// }

// const result = twoSum([2, 7, 11, 15], 9);
// console.log(result);

// var twoSum = function (nums, target) {
//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       if (nums[i] + nums[j] === target) {
//         return [i, j];
//       }
//     }
//   }
// };
// const result1 = twoSum([2, 7, 11, 15], 9);
// console.log(result1);

// const strs = ["flower", "flow", "flight"];
// let k = strs[0];
// for (let i = 0; i < strs.length; i++) {
//   for (let j = 0; j < k.length && j < strs[i].length; j++) {
//     if (k[j] !== strs[i][j]) {
//       k = k.slice(0, j);
//     }
//   }
// }
// console.log(k);

// const f2 = strs[2].split("");
// const f3 = strs[3].split("");
// console.log(f1);

// for (let i = 0; i < strs.length; i++) {
//   let check = false;
//   for (let j = 0; j < k.length; j++) {
//     if (strs[i] == k[j]) {
//       check = true;
//       break;
//     }
//   }
//   if (!check) {
//     k = strs[i];
//     check = true;
//   }
// }
// console.log(k.split(""));

// const threeSum = (nums) => {
//   let duplicateRemove = new Set();
//   let sortArray = [];

//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i + 1; j < nums.length; j++) {
//       for (let k = j + 1; k < nums.length; k++) {
//         if (nums[i] + nums[j] + nums[k] == 0) {
//           let item = [nums[i], nums[j], nums[k]].sort((a, b) => a - b);
//           let key = item.join(",");
//           if (!duplicateRemove.has(key)) {
//             duplicateRemove.add(key);
//             sortArray.push(key.split(",").map(Number));
//           }
//         }
//       }
//     }
//   }
//   return sortArray;
// };
// let result = threeSum([-1, 0, 1, 2, -1, -4]);
// console.log(result);

//   for (let i = 0; i < sortArray.length; i++) {
//     let current = sortArray[i];
//     let k = false;
//     for (let j = 0; j < duplicateRemove.length; j++) {
//       if (
//         current[0] == duplicateRemove[j][0] &&
//         current[1] == duplicateRemove[j][1] &&
//         current[2] == duplicateRemove[j][2]
//       ) {
//         k = true;
//         break;
//       }
//     }
//     if (!k) {
//       duplicateRemove.push(sortArray[i]);
//     }
//   }
//   return duplicateRemove;
// };
// let result = threeSum([-1, 0, 1, 2, -1, -4]);
// console.log(result);

// let nums = [1, 2, 4, 8];
// let target = 10;
// let answer = 0;
// for (let i = 0; i < nums.length; i++) {
//   for (let j = i + 1; j < nums.length; j++) {
//     for (let k = j + 1; k < nums.length; k++) {
//       if (nums[i] + nums[j] + nums[k] >= target) {
//       }
//     }
//   }
// }

// let nums = [2, 1, 0, -1, -2, 3];
// let target = 2;
// let result = [];
// for (let i = 0; i < nums.length; i++) {
//   for (let j = i + 1; j < nums.length; j++) {
//     for (let k = j + 1; k < nums.length; k++) {
//       for (let l = k + 1; l < nums.length; l++) {
//         let sum = nums[i] + nums[j] + nums[k] + nums[l];
//         if (sum == target) {
//           let quad = [nums[i], nums[j], nums[k], nums[l]].sort((a, b) => a - b);
//           if (!result.some((r) => r.join() === quad.join())) {
//             result.push(quad);
//           }
//         }
//       }
//     }
//   }
// }
// console.log(result);

// let nums = [2, 1, 0, -1, -2, 3];
// let target = 2;
// let result = [];
// for (let i = 0; i < nums.length; i++) {
//   for (let j = i + 1; j < nums.length; j++) {
//     for (let k = j + 1; k < nums.length; k++) {
//       for (let l = k + 1; l < nums.length; l++) {
//         let sum = nums[i] + nums[j] + nums[k] + nums[l];
//         if (sum == target) {
//           let quad = [nums[i], nums[j], nums[k], nums[l]].sort((a, b) => a - b);
//           if (!result.some((r) => r.join() === quad.join())) {
//             result.push(quad);
//           }
//         }
//       }
//     }
//   }
// }

// console.log(result);

// let nums = [0, 0, 1, 1, 1, 2, 2, 3];
// let result = 0;
// let count = 0;

// for (let i = 0; i < nums.length; i++) {
//   let bk = false;

//   for (let j = 0; j < result; j++) {
//     if (nums[i] == nums[j]) {
//       bk = true;
//       break;
//     }
//   }

//   if (!bk) {
//     nums[result] = nums[i];
//     result++;
//     // count++;
//   }
// }
// nums.length = result;
// // console.log(count);
// // console.log(result);
// console.log(nums);

// let arr = [4, 1, 4, 2, 4];
// let x = 4;
// let k = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] !== x) {
//     arr[k] = arr[i];
//     k++;
//   }
// }
// let m = arr.slice(0, k);
// console.log(m);

// const arr = [1, 2, 3];
// let n = arr[0];
// let l = arr.length - 1;
// for (let i = arr.length - 1; i >= 0; i--) {
//   if (arr[i] <= l) {
//     [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
//     break;
//   }
// }
// console.log(arr);

// const arr = [1, 2, 3];
// let n = arr[0];
// let l = arr.length - 1;
// let i;

// // Find the break point
// for (i = arr.length - 2; i >= 0; i--) {
//   if (arr[i] <= l) {
//     [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
//     break;
//   }
// }

// console.log(arr);

// const str = "PAHNAPLSIIGYIR";
// let numberRow = 3;
// let rows = new Array(numberRow).fill("");
// let row = 0;
// let going = true;

// for (let i = 0; i < str.length; i++) {
//   rows[row] += str[i];
//   if (row == 0) {
//     going = true;
//   }

//   if (row == numberRow - 1) {
//     going = false;
//   }
//   if (going) {
//     row++;
//   } else {
//     row--;
//   }
// }
// console.log(rows.join(""));

// const str = "PAHNAPLSIIGYIR";
// let numberRow = 3;
// let rows = new Array(numberRow).fill("");
// let row = 0;
// let going = true;

// for (let i = 0; i < str.length; i++) {
//   rows[row] += str[i];

//   // Top row → go down
//   if (row == 0) going = true;

//   // Bottom row → go up
//   if (row == numberRow - 1) going = false;

//   // Move row pointer
//   if (going) row++;
//   else row--;
// }

// console.log(rows.join("")); // ✅ Correct output

// function name(s) {
//   let string = s.trimStart();
//   let skip = 1;
//   let i = 0;
//   if (string[i] == "-") {
//     skip = -1;
//     i++;
//   } else if (string[i] == "+") {
//     i++;
//   }

//   let num = 0;

//   for (; i < string.length; i++) {
//     if (string[i] >= '0' && string[i] <= '9') {
//       break;
//     }
//     num = num * 10 + (string[i] - "0");
//   }
//   return num * skip;
// }
// let result = name("-42abc");
// console.log(result);

// function name(s) {
//   let string = s.trimStart();

//   let skip = 1;
//   let i = 0;

//   if (string[i] == "-") {
//     skip = -1;
//     i++;
//   } else if (string[i] == "+") {
//     i++;
//   }

//   let num = 0;

//   for (; i < string.length; i++) {
//     if (string[i] < "0" || string[i] > "9") {
//       break;
//     }
//     num = num * 10 + (string[i] - "0");
//   }

//   return num * skip;
// }

// console.log(name("-42abc")); // -42

// let s = "123edjbhiujhkbj";

// let result = 0;

// for (let i = 0; i < s.length; i++) {
//   if (s[i] < "0" || s[i] > "9") {
//     break;
//   }
//   result = result * 10 + (s[i] - "0");
// }
// console.log(result);

// var isMatch = function (s, p) {
//   function go(i, j) {
//     if (p.length === 0) {
//       return s;
//     }
//     let first = s[i] === p[j] || p[j] === ".";
//     if (i > s.length && p[j + 2]) {

//     }
//   }
//   go(0, 0);
// };
// console.log(isMatch("aa", "a*"));

// var searchInsert = function (nums, target) {
//   let start = nums[0];
//   let end = nums.length - 1;
//   console.log(start, end);
// };
// searchInsert([1, 3, 5, 6], 5);

// function name(params) {
//   return params.reduce((acc, curr) => {
//     acc[curr] = (acc[curr] || 0) + 1;
//     return acc;
//   }, {});
// }
// console.log(name(["hello", "hello", "usman", "ali"]));

// Array of student objects
const students = [
  {
    name: "ali khan",
    course: "web development",
    enrollmentDate: new Date("2026-01-10"),
  },
  {
    name: "sara ahmed",
    course: "data science",
    enrollmentDate: new Date("2026-02-15"),
  },
  {
    name: "bilal shah",
    course: "graphic design",
    enrollmentDate: new Date("2026-04-01"),
  },
];

// Array of employee objects
const employees = [
  {
    employeeName: "ali khan",
    baseSalary: 50000,
    hoursWorked: 45,
    eligibleForBonus: true,
  },
  {
    employeeName: "sara ahmed",
    baseSalary: 60000,
    hoursWorked: 38,
    eligibleForBonus: false,
  },
  {
    employeeName: "bilal shah",
    baseSalary: 55000,
    hoursWorked: 50,
    eligibleForBonus: true,
  },
  {
    employeeName: "hina malik",
    baseSalary: 48000,
    hoursWorked: 42,
    eligibleForBonus: false,
  },
];
// Function to process student data
function processEnrollments(studentArray) {
  const courseStartDate = new Date("2026-04-30");
  return studentArray.map((student) => {
    let fee;

    // switch for course fee
    switch (student.course.toLowerCase()) {
      case "web development":
        fee = 200;
        break;
      case "data science":
        fee = 250;
        break;
      case "graphic design":
        fee = 150;
        break;
      default:
        fee = 0;
    }
    const diffTime = courseStartDate - student.enrollmentDate;

    // convert to days
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    if (diffDays < 30) fee = fee * 0.9;
    const formetName = student.name
      .split(" ")
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join(" ");
    const formetCourse = student.course
      .split(" ")
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join(" ");
    const today = new Date();
    const duration = Math.floor(
      (today - student.enrollmentDate) / (1000 * 60 * 60 * 24),
    );

    return {
      formetName,
      fee: fee,
      duration,
      formetCourse,
      // 👉 baqi fields tum add karo
    };
  });
}

// Function call
// const result = processEnrollments(students);
// console.log(result);

function employeePayrollSystem(employeArray) {
  return employeArray.map((employe) => {
    let base = employe.baseSalary;

    let overPay = 0;
    if (employe.hoursWorked > 40) {
      let extraHours = employe.hoursWorked - 40;
      overPay = extraHours * (base / 40) * 1.5;
    }

    let bonus = 0;

    if (employe.eligibleForBonus) {
      bonus = base * 0.1;
    }

    let totalSalary = base + overPay + bonus;

    // 4️⃣ Deduction
    if (totalSalary > 10000) {
      totalSalary -= 30;
    }

    const formatName = employe.employeeName
      .split(" ")
      .map((names) => names[0].toUpperCase() + names.slice(1))
      .join(" ");

    return {
      name: formatName,
      baseSalary: base,
      overPay: overPay.toFixed(2),
      bonus: bonus.toFixed(2),
      totalSalary: totalSalary.toFixed(2),
    };
  });
}

const result1 = employeePayrollSystem(employees);
console.log(result1);
