//Q1: Write a program that shows an alert with the message "hello Aashir"
alert("Hello Aashir") 

//Q2: Show  an alert that says "Invalid Password"
alert("Invalid Password")

//Q3: Display an alert with your name and your favorite color in the same message.
alert("My name is Aashir, My favourite color is blue.")

//Q4: Create a variable called userName and store your name in it. Show it in an alert.
var userName = "Muhammad Aashir";
alert(userName)

//Q5: Make a variable message with the value "Hello World" and display it.
var message = "Hello World";
alert(message)

//Q6: Create variables for studentName, age, and grade. Show all in separate alerts.
var studentName = "Muhammad Aashir";
var age = 22;
var grade = "A Grade";
alert(studentName)
alert(age)
alert(grade)

//Q7: Create a variable myAge and assign your age. Show it in an alert.
var myAge = 22;
alert(myAge)

//Q8: Store your marks in 5 subjects in different variables and show the total using alerts.
var eng_marks = 89;
var urdu_marks = 80;
var math_marks = 83;
var isl_marks = 87;
var phy_marks = 88;
alert(eng_marks + urdu_marks + math_marks + isl_marks + phy_marks)

//Q9: Make a variable temperature with a number value and display "The temperature is ___°C".
var temperature = 21;
alert("The temperature is "+ temperature+ "°C")

//Q10: Write 5 examples of legal variable name.
// value_1
// $value2
// _value3_
// valueFour
// __value_5__

//Q11: Write 5 examples of legal variable name.
//value 1        //We can't add space between the Variable.
//value 1        //We can't create Variable one more time by same name.
//+value_3       //We can't start the Variable by + sign
//@value 4       //We can't use special character in variable, Besides $ sign.
//5value         // we can't use number in start of a Variable.

//Q12: Create a variable using camelCase and display it.
var fullName = "Shaikh Muhammad Aashir Hamid Azeemi";
alert(fullName)

//Q13: Create a variable with a name that starts with $ and another with _ — display both.
var $name = "Aashir";
var _Age = 22;
alert($name)
alert(_Age)

//Q14: Create two variables num1 and num2. Add them and show the result in an alert.
var num_1 = 10;
var num_2 = 5;
var result = num_1 + num_2;
alert(result)

//Q15: Subtract 5 from 10 and display the answer.
var Subtract = num_1 - num_2;
alert(Subtract)

//Q16: Multiply any two numbers and show the product.
var Multiply = num_1 * num_2;
alert(Multiply)

//Q17: Divide 50 by 5 and show the result.
var num1 = 50;
var num2 = 5;
var Result = num1 / num2;
alert(Result)

//Q18: Use the modulus (%) operator to find the remainder when 10 is divided by 3.
var ten = 10;
var three = 3;
var remainder = ten % three;
alert(remainder)

//Q19: Use increment (++)on a variable and display before and after its value.
var a = 2;
a++;
alert(a)
alert(++a)

//Q20: Use decrement (--) on a variable and display before and after its value.
var b = 3;
b--;
alert(b)
alert(--b)

//Q21: Write an expression 2 + 3 * 4 and display the result.
var x = 2 + 3 * 4;
alert(x)

//Q22: Now use parentheses to make it (2 + 3) * 4. Display the new result and explain the difference.
var y = (2 + 3) * 4;  // in this case javascript solve the bracket first.
alert(y)

//Q23: Write a program to calculate the total of 10 + 5 * 2 - 3 / 3 and see how JavaScript solves it.
var z = 10 + 5 * 2 - 3 / 3;
alert(z)

//Q24: Combine two strings "Hello" and "World" using + and show "Hello World".
var string1 = "Hello";
var string2 = "World";
alert(string1 + string2)

//Q25: Ask the user’s name using a variable and show "Welcome, [name]!" in an alert.
var user_name = prompt("What's your Name..?");
alert("welcome, " + user_name + "..!")

//Q26: Combine a name and an age like "Ali is 18 years old." using string concatenation.
var naam = "Ali";
var umer = 18;
alert(naam + " is " + umer + " years old.")

//Q27: Combine "The total marks are " with a number variable and display it.
var obt_marks = 88;
var T_marks = 100;
alert("The total marks are " + obt_marks + " out of " + T_marks)

//Q28: Ask the user for their favorite color using prompt() and show it in an alert.
var fav_color = prompt("Apka pasandida rang konsa hai..?")
alert(fav_color)

//Q29: Ask the user for two numbers using prompt(), add them, and show the sum.
var firstNum = Number(prompt("Enter your First number..!"))
var secondNum = Number(prompt("Enter your Second number..!"))
alert(firstNum + secondNum)

//Q30: Ask the user’s name and age, then show an alert like "Hello Ali, you are 19 years old."
var $userName = prompt("What's your Name..?")
var $userAge = Number(prompt("And your Age..?"))
alert("Hello " + $userName + ", You are " + $userAge + " years old.")