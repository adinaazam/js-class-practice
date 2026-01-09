 /*
Chapter 1 Alert 
*/
 /*
1. Write a script to greet your website visitor using JS alert box.
*/
alert ("welcome to our website!");
/*
2. Write a script to display following message on your web page.
*/
alert ("Error! Please enter a valid password");
/*
3. Write a script to display following message on your web page.
(Hint: Use line break)
*/
alert ("Welcome to JS land <br> Happy Coding!");
/*
4. Write a script to display following messages in sequence.
*/
alert("Welcome to JS Land.....")
alert("Happy Coding!")
/*
5. Generate the following message through browser’s developer console.
*/
console.log("Hello..... I can run JS through my web browser's console");
/*
Chapter 2 Variables for strings
*/
/*
 1. Declare a variable called username
*/
var username;
/*
 2. Declare a variable called myName & assign your full name
 */
var myName = "Adina Azam";
/*
3. Write script to
a) Declare a JS variable, titled message.
*/
var message;
/*
 b) Assign "Hello World" to variable message
 */
message = "Hello World";
/*
 c) Display the message in alert box
 */
alert(message);
/*
4. Write a script to save student’s bio data in JS variables and show the data in alert boxes.
*/
var studentName = "Adina Azam";
var age = "21 years old";
var course = "Front-End Development";

alert(studentName);
alert(age);
alert(course);
/*
5. Write a script to display the following alert using one JS
variable:
*/
var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP"; 
alert(pizza);
/*
6. Declare a variable called email and assign to it a string that
represents your Email Address(e.g. example@example.com).
Show the blow mentioned message in an alert box.(Hint: use
string concatenation)
*/
var email = "adinaazam234@gmail.com";
alert("My email address is " + email );
/*
7. Declare a variable called book & give it the value “A
smarter way to learn JavaScript”. Display the following
message in an alert box:
*/
var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the book " + book);
/* 
8. Display something in browser through JS
*/
document("Yah! I can write HTML content through JavaScript");
/*
 9. Store string in variable & show in alert and browser
 */
var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design);
document.writeln(design);
/*
Chapter 3 VARIABLES FOR NUMBERS
/* 
1. Declare a variable called age & assign to it your age. Show
your age in an alert box.
*/
var age = 21;
alert("I am " + age + " years old");
/*
2. Declare & initialize a variable to keep track of how many
times a visitor has visited a web page. Show his/her
number of visits on your web page. For example: “You
have visited this site N times”.
*/
var visitCount = 5; 
document.write("You have visited this site " + visitCount + " times");
/*
3. Declare a variable called birthYear & assign to it your
birth year. Show the following message in your browser:
*/
var birthYear = 2004;
document("My birth year is " + birthYear + "<br>");
document("Data type of my declared variable is number");
/*
4. A visitor visits an online clothing store
www.xyzClothing.com . Write a script to store in variables
the following information:
a. Visitor’s name
b. Product title
c. Quantity i.e. how many products a visitor wants to
order
Show the following message in your browser: “John
Doe ordered 5 T-shirt(s) on XYZ Clothing store”.
*/
var visitorName = "John Doe";
var productTitle = "T-shirt";
var quantity = 5;

document(visitorName + " ordered " + quantity + " " + productTitle + "(s) on XYZ Clothing store");
/*
Chapter 4 VARIABLE NAMES: LEGAL & ILLEGAL
*/
/*
1. Declare 3 variables in one statement.
*/
var name, age, city;
/*
2. Declare 5 legal & 5 illegal variable names
Legal Variable Names
*/
var userName;
var _total;
var $price;
var firstName;
var my_variable1;
/*
Illegal Variable Names

var 1name;      
var my-name;
var var;       
var user name;
var @email;  
*/  
/*
3. Display this in your browser
a) A heading stating “Rules for naming JS variables”
b) Variable names can only contain ______, ______,
______ and ______.
For example $my_1stVariable
c) Variables must begin with a ______, ______ or
_____. For example $name, _name or name
d) Variable names are case _________
e) Variable names should not be JS _________
*/
document("<h1>Rules for naming JS variables</h1>");

document("Variable names can only contain letters, numbers, $ and _. ");
document("For example $my_1stVariable<br><br>");

document("Variables must begin with a letter, $ or _. ");
document("For example $name, _name or name<br><br>");

document("Variable names are case sensitive<br><br>");

document("Variable names should not be JS keywords");

/*
chapter 5 MATH EXPRESSIONS
*/
/*
1. Write a program that take two numbers & add them in a
new variable. Show the result in your browser.
*/
var num1 = 3;
var num2 = 5;
var sum = num1 + num2;

documentwrite ("Sum of " + num1 + " and " + num2 + " is " + sum);
/*
2. Repeat task1 for subtraction, multiplication, division &
modulus.
*/
var num1 = 3;
var num2 = 5;

documentwrite("Subtraction of " + num1 + " and " + num2 + " is " + (num1 - num2) + "<br>");
documentwrite("Multiplication of " + num1 + " and " + num2 + " is " + (num1 * num2) + "<br>");
documentwrite("Division of " + num1 + " and " + num2 + " is " + (num1 / num2) + "<br>");
documentwrite("Modulus of " + num1 + " and " + num2 + " is " + (num1 % num2));
/*
3. Do the following using JS Mathematic Expressions
a. Declare a variable.
b. Show the value of variable in your browser like “Value
after variable declaration is: ??”.
c. Initialize the variable with some number.
d. Show the value of variable in your browser like “Initial
value: 5”.
e. Increment the variable.
f. Show the value of variable in your browser like “Value after increment is: 6”.
g. Add 7 to the variable.
h. Show the value of variable in your browser like “Value after addition is: 13”.
i. Decrement the variable.
j. Show the value of variable in your browser like “Value after decrement is: 12”.
k. Show the remainder after dividing the variable’s value by 3.
l. Output : “The remainder is : 0”.
*/
var number;
documentwrite("Value after variable declaration is: " + number + "<br>");
number = 5;
documentwrite("Initial value: " + number + "<br>");
number++;
documentwrite("Value after increment is: " + number + "<br>");
number = number + 7;
documentwrite("Value after addition is: " + number + "<br>");
number--;
documentwrite("Value after decrement is: " + number + "<br>");
var remainder = number % 3;
documentwrite("The remainder is: " + remainder + "<br><br>");
/*
4. Cost of one movie ticket is 600 PKR. Write a script to
store
ticket price in a variable & calculate the cost of buying 5
tickets
to a movie. Example output:
*/

var ticketPrice = 600;
var totalCost = ticketPrice * 5;

documentwrite("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR<br><br>");
/*
5. Write a script to display multiplication table of any
number in your browser. 
*/

var num = 4;

documentwrite("Multiplication Table of 4<br><br>");
documentwrite(num + " x 1 = " + (num * 1) + "<br>");
documentwrite(num + " x 2 = " + (num * 2) + "<br>");
documentwrite(num + " x 3 = " + (num * 3) + "<br>");
documentwrite(num + " x 4 = " + (num * 4) + "<br>");
documentwrite(num + " x 5 = " + (num * 5) + "<br>");
documentwrite(num + " x 6 = " + (num * 6) + "<br>");
documentwrite(num + " x 7 = " + (num * 7) + "<br>");
documentwrite(num + " x 8 = " + (num * 8) + "<br>");
documentwrite(num + " x 9 = " + (num * 9) + "<br>");
documentwrite(num + " x 10 = " + (num * 10));
/*
6. The Temperature Converter: It’s hot out! Let’s make a
converter based on the steps here.
a. Store a Celsius temperature into a variable.
b. Convert it to Fahrenheit & output “NNoC is NNoF”.
c. Now store a Fahrenheit temperature into a variable.
d. Convert it to Celsius & output “NNoF is NNoC”.
*/
var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
documentwrite(celsius + "°C is " + fahrenheit + "°F<br>");

var fTemp = 70;
var cTemp = (fTemp - 32) * 5/9;
documentwrite(fTemp + "°F is " + cTemp + "°C<br><br>");
/*
7. Write a program to implement checkout process of a
shopping cart system for an e-commerce website. Store
the following in variables

a. Price of item 1
b. Price of item 2
c. Ordered quantity of item 1
d. Ordered Quantity of item 2
e. Shipping charges

Compute the total cost & show the receipt in your browser.
*/


var priceItem1 = 650;
var priceItem2 = 100;
var qtyItem1 = 3;
var qtyItem2 = 7;
var shippingCharges = 100;

var total =
  (priceItem1 * qtyItem1) +
  (priceItem2 * qtyItem2) +
  shippingCharges;

documentwrite("<h3>Shopping Cart</h3>");
documentwrite("Price of item 1 is " + priceItem1 + "<br>");
documentwrite("Quantity of item 1 is " + qtyItem1 + "<br>");
documentwrite("Price of item 2 is " + priceItem2 + "<br>");
documentwrite("Quantity of item 2 is " + qtyItem2 + "<br>");
documentwrite("Shipping Charges " + shippingCharges + "<br><br>");
documentwrite("Total cost of your order is " + total + "<br><br>");
/*
8. Store total marks & marks obtained by a student in 2
variables. Compute the percentage & show the result in
your browser
*/

var totalMarks = 980;
var obtainedMarks = 804;

var percentage = (obtainedMarks / totalMarks) * 100;

documentwrite("Total Marks: " + totalMarks + "<br>");
documentwrite("Marks Obtained: " + obtainedMarks + "<br>");
documentwrite("Percentage: " + percentage + "%");
/*
9. Assume we have 10 US dollars & 25 Saudi Riyals. Write a
script to convert the total currency to Pakistani Rupees.
Perform all calculations in a single expression.
(Exchange rates : 1 US Dollar = 104.80 Pakistani Rupee
and 1 Saudi Riyal = 28 Pakistani Rupee)
*/
var totalPKR = (10 * 104.80) + (25 * 28);
documentwrite("Total Currency in PKR: " + totalPKR + "<br><br>");

/*
10. Write a program to initialize a variable with some
number and do arithmetic in following sequence:
a. Add 5
b. Multiply by 10
c. Divide the result by 2
Perform all calculations in a single expression
*/

var result = ((10 + 5) * 10) / 2;
documentwrite("Result is: " + result + "<br><br>");
/*
11. The Age Calculator: Forgot how old someone is?
Calculate it!
a. Store the current year in a variable.
b. Store their birth year in a variable.
c. Calculate their 2 possible ages based on the stored
values.

Output them to the screen like so: “They are either NN or NN
years old”.
*/

var currentYear = 2026;
var birthYear = 2004;

documentwrite("They are either " +(currentYear - birthYear) +" or " +(currentYear - birthYear - 1) + " years old<br><br>");
/*
12. The Geometrizer: Calculate properties of a circle.
a. Store a radius into a variable.

b. Calculate the circumference based on the radius, and
output “The circumference is NN”.
(Hint : Circumference of a circle = 2 π r , π = 3.142)
Calculate the area based on the radius, and output “The
area is NN”. (Hint : Area of a circle = π r2, π = 3.142)
*/
var radius = 20;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * radius * radius;

documentwrite("The circumference is " + circumference + "<br>");
documentwrite("The area is " + area + "<br><br>");
/*
13. The Lifetime Supply Calculator: Ever wonder how
much a “lifetime supply” of your favorite snack is?
Wonder no more.
a. Store your favorite snack into a variable
b. Store your current age into a variable.
c. Store a maximum age into a variable.
d. Store an estimated amount per day (as a number).
e. Calculate how many would you eat total for the rest of
your life.
Output the result to the screen like so: “You will need
NNNN to last you until the ripe old age of NN”.
*/
var snack = "Chocolate chip";
var currentAge = 15;
var maxAge = 65;
var perDay = 3;

var totalSnacks = (maxAge - currentAge) * 365 * perDay;

documentwrite("You will need " + totalSnacks + "150 " +snack + " to last you until the ripe old age of " +
  maxAge
);


