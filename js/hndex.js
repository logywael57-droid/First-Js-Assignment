
// ----------------------
// Question 1
// Print a number
var q1 = parseInt(prompt("Q1: Enter a number:"));
console.log("Q1 Output:", q1);

// ----------------------
// Question 2
// Check if number is divisible by 3 and 4
var q2 = parseInt(prompt("Q2: Enter a number:"));
if (q2 % 3 === 0 && q2 % 4 === 0) {
    console.log("Q2 Output: Yes");
} else {
    console.log("Q2 Output: No");
}

// ----------------------
// Question 3
// Get the max of two numbers
var a = parseInt(prompt("Q3: Enter first number:"));
var b = parseInt(prompt("Q3: Enter second number:"));
if (a > b) {
    console.log("Q3 Output:", a);
} else {
    console.log("Q3 Output:", b);
}

// ----------------------
// Question 4
// Check if number is positive or negative
var q4 = parseInt(prompt("Q4: Enter a number:"));
if (q4 < 0) {
    console.log("Q4 Output: negative");
} else {
    console.log("Q4 Output: positive");
}

// ----------------------
// Question 5
// Get max and min of 3 numbers
var x = parseInt(prompt("Q5: Enter first number:"));
var y = parseInt(prompt("Q5: Enter second number:"));
var z = parseInt(prompt("Q5: Enter third number:"));

var max5 = x;
if (y > max5) max5 = y;
if (z > max5) max5 = z;

var min5 = x;
if (y < min5) min5 = y;
if (z < min5) min5 = z;

console.log("Q5 Max element =", max5);
console.log("Q5 Min element =", min5);

// ----------------------
// Question 6
// Check if number is even or odd
var q6 = parseInt(prompt("Q6: Enter a number:"));
if (q6 % 2 === 0) {
    console.log("Q6 Output: even");
} else {
    console.log("Q6 Output: odd");
}

// ----------------------
// Question 7
// Check if character is vowel
var char = prompt("Q7: Enter a character:");
switch (true) {
    case char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u':
        console.log("Q7 Output: vowel");
        break;
    default:
        console.log("Q7 Output: consonant");
        break;
}

// ----------------------
// Question 8
// Print numbers from 1 to entered number
var q8 = parseInt(prompt("Q8: Enter a number:"));
for (var i = 1; i <= q8; i++) {
    console.log(i);
}

// ----------------------
// Question 9
// Multiplication table of a number up to 12
var q9 = parseInt(prompt("Q9: Enter a number:"));
for (var i = 1; i <= 12; i++) {
    console.log(q9 * i);
}

// ----------------------
// Question 10
// Print all even numbers from 1 to entered number
var q10 = parseInt(prompt("Q10: Enter a number:"));
for (var i = 1; i <= q10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// ----------------------
// Question 11
// Power of a number (a^b) without using Math.pow
var base = parseInt(prompt("Q11: Enter base number:"));
var exponent = parseInt(prompt("Q11: Enter exponent:"));
var result = 1;
for (var i = 1; i <= exponent; i++) {
    result *= base;
}
console.log("Q11 Output:", result);

// ----------------------
// Question 12
// Calculate total, average, and percentage of 5 subjects
var total = 0;
for (var i = 1; i <= 5; i++) {
    var mark = parseInt(prompt("Q12: Enter mark for subject " + i + ":"));
    total += mark;
}
var average = total / 5;
var percentage = (total / 500) * 100;

console.log("Q12 Total marks =", total);
console.log("Q12 Average marks =", average);
console.log("Q12 Percentage =", percentage + "%");

// ----------------------
// Question 13
// Input month number and print number of days
var month = parseInt(prompt("Q13: Enter month number (1-12):"));
switch (month) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        console.log("Q13 Days in Month: 31");
        break;
    case 4: case 6: case 9: case 11:
        console.log("Q13 Days in Month: 30");
        break;
    case 2:
        console.log("Q13 Days in Month: 28 or 29");
        break;
    default:
        console.log("Q13 Invalid month number");
}

// ----------------------
// Question 14
// Input marks of 5 subjects and find percentage and grade
var phy = parseInt(prompt("Q14: Enter Physics marks:"));
var chem = parseInt(prompt("Q14: Enter Chemistry marks:"));
var bio = parseInt(prompt("Q14: Enter Biology marks:"));
var math = parseInt(prompt("Q14: Enter Math marks:"));
var comp = parseInt(prompt("Q14: Enter Computer marks:"));

var totalMarks = phy + chem + bio + math + comp;
var percentage14 = (totalMarks / 500) * 100;
console.log("Q14 Percentage:", percentage14 + "%");

switch (true) {
    case percentage14 >= 90: console.log("Grade: A"); break;
    case percentage14 >= 80: console.log("Grade: B"); break;
    case percentage14 >= 70: console.log("Grade: C"); break;
    case percentage14 >= 60: console.log("Grade: D"); break;
    case percentage14 >= 40: console.log("Grade: E"); break;
    default: console.log("Grade: F");
}

// ----------------------
// Question 15
// Using switch – print total number of days in month
var month15 = parseInt(prompt("Q15: Enter month number (1-12):"));
switch (month15) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        console.log("Q15 Number of days: 31"); break;
    case 4: case 6: case 9: case 11:
        console.log("Q15 Number of days: 30"); break;
    case 2:
        console.log("Q15 Number of days: 28 or 29"); break;
    default:
        console.log("Q15 Invalid month");
}

// ----------------------
// Question 16
// Check if character is vowel or consonant (switch)
var ch = prompt("Q16: Enter a character:");
switch (true) {
    case ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u':
        console.log("Q16 Vowel"); break;
    default:
        console.log("Q16 Consonant");
}

// ----------------------
// Question 17
// Find maximum between two numbers using switch
var n1 = parseInt(prompt("Q17: Enter first number:"));
var n2 = parseInt(prompt("Q17: Enter second number:"));
switch (true) {
    case n1 > n2: console.log("Q17 Max:", n1); break;
    case n2 > n1: console.log("Q17 Max:", n2); break;
    default: console.log("Q17 Both are equal");
}

// ----------------------
// Question 18
// Check whether a number is even or odd using switch
var num18 = parseInt(prompt("Q18: Enter a number:"));
switch (num18 % 2) {
    case 0: console.log("Q18 Even"); break;
    default: console.log("Q18 Odd");
}

// ----------------------
// Question 19
// Check whether a number is positive, negative or zero using switch
var num19 = parseInt(prompt("Q19: Enter a number:"));
switch (true) {
    case num19 > 0: console.log("Q19 Positive"); break;
    case num19 < 0: console.log("Q19 Negative"); break;
    default: console.log("Q19 Zero");
}

// ----------------------
// Question 20
// Simple calculator using switch
var number1 = parseInt(prompt("Q20: Enter first number:"));
var number2 = parseInt(prompt("Q20: Enter second number:"));
var operator = prompt("Q20: Enter operator (+, -, *, /):");

switch (operator) {
    case '+': console.log("Q20 Result:", number1 + number2); break;
    case '-': console.log("Q20 Result:", number1 - number2); break;
    case '*': console.log("Q20 Result:", number1 * number2); break;
    case '/': console.log("Q20 Result:", number1 / number2); break;
    default: console.log("Q20 Invalid operator");
}
