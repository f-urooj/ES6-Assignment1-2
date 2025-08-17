// Assignment 2
// Question 1
var name= prompt("Please Enter your Name:");
name = name.toUpperCase();
var total = prompt("Please Enter your Total Marks:");
const sciMarks = parseInt(prompt("Please Enter your Science Marks:"))
const mathMarks = parseInt(prompt("Please Enter your Math Marks:"))
const engMarks = parseInt(prompt("Please Enter your English Marks:"))
var obtMarks= sciMarks+mathMarks+engMarks
var percentage= (obtMarks/total)*100;
var grade;
if(percentage>=90){
grade= "A+"
}
else if(percentage >=80 && percentage < 90){
grade= "A"
}
else if(percentage >=70 && percentage <80){
grade= "B"
}
else if(percentage >=60 && percentage <70){
grade= "C"
}
var bioData=`
Name: ${name} <br>
Science Marks: ${sciMarks} <br>
Math Marks: ${mathMarks} <br>
English Marks: ${engMarks} <br>
--------------------------<br><br><br>
Total Marks: ${total} <br>
Obtained Marks: ${obtMarks} <br>
Percentage %: ${percentage} <br>
Grade: ${grade}`
document.write(bioData)
