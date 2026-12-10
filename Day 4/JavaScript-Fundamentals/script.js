
/*
==================================================
DAY 4 - JAVASCRIPT FUNDAMENTALS
STUDENT INFORMATION MANAGEMENT SYSTEM
==================================================
*/


// ================================================
// 1. STUDENT INFORMATION
// ================================================

console.log("===== STUDENT INFORMATION =====");

// Student details

let studentName = "Jahnavi";
let rollNumber = "22";
let branch = "Computer Science";
let college = "SRGEC";
let year = 4;

// Display student information

console.log("Name:", studentName);
console.log("Roll Number:", rollNumber);
console.log("Branch:", branch);
console.log("College:", college);
console.log("Year:", year);

// Display student information on webpage

document.getElementById("studentDetails").innerHTML =
    "<div class='student-info'>" +
    "<p><b>Name:</b> " + studentName + "</p>" +
    "<p><b>Roll Number:</b> " + rollNumber + "</p>" +
    "<p><b>Branch:</b> " + branch + "</p>" +
    "<p><b>College:</b> " + college + "</p>" +
    "<p><b>Year:</b> " + year + "</p>" +
    "</div>";


// ================================================
// COMMON FUNCTION TO DISPLAY OUTPUT
// ================================================

let outputArea = document.getElementById("output");

function displayOutput(title, result) {

    console.log(title);
    console.log(result);

    let section = document.createElement("div");
    section.className = "output-section";

    let heading = document.createElement("h3");
    heading.textContent = title;

    let content = document.createElement("pre");
    content.textContent = result;

    section.appendChild(heading);
    section.appendChild(content);

    outputArea.appendChild(section);
}


// ================================================
// 2. JAVASCRIPT INTRODUCTION AND TOKENS
// ================================================


// 2.1 IDENTIFIERS

console.log("\n===== IDENTIFIERS =====");

let tokenStudentName = "Jahnavi";
let tokenStudentAge = 21;

console.log("Student Name:", tokenStudentName);
console.log("Student Age:", tokenStudentAge);

displayOutput(
    "1. Identifiers",
    "Identifiers are names given to variables and functions.\n" +
    "Student Name: " + tokenStudentName + "\n" +
    "Student Age: " + tokenStudentAge
);


// 2.2 KEYWORDS

console.log("\n===== KEYWORDS =====");

let tokenCourse = "JavaScript";
const tokenCollege = "SRGEC";
var tokenYear = 4;

console.log(tokenCourse);
console.log(tokenCollege);
console.log(tokenYear);

displayOutput(
    "2. Keywords",
    "Keywords are reserved words in JavaScript.\n" +
    "let, const and var are examples of keywords.\n" +
    "Course: " + tokenCourse + "\n" +
    "College: " + tokenCollege + "\n" +
    "Year: " + tokenYear
);


// 2.3 LITERALS

console.log("\n===== LITERALS =====");

let stringLiteral = "Jahnavi";
let numberLiteral = 85;
let booleanLiteral = true;

console.log(stringLiteral);
console.log(numberLiteral);
console.log(booleanLiteral);

displayOutput(
    "3. Literals",
    "Literals are fixed values written directly in code.\n" +
    "String: " + stringLiteral + "\n" +
    "Number: " + numberLiteral + "\n" +
    "Boolean: " + booleanLiteral
);


// 2.4 OPERATORS

console.log("\n===== OPERATORS =====");

let studentMarks = 85;
let bonusMarks = 5;

console.log("Addition:", studentMarks + bonusMarks);
console.log("Subtraction:", studentMarks - bonusMarks);
console.log("Multiplication:", studentMarks * bonusMarks);
console.log("Division:", studentMarks / bonusMarks);

console.log("Comparison:", studentMarks > 80);
console.log("Logical:", studentMarks > 80 && bonusMarks > 0);

displayOutput(
    "4. Operators",
    "Addition: " + (studentMarks + bonusMarks) + "\n" +
    "Subtraction: " + (studentMarks - bonusMarks) + "\n" +
    "Multiplication: " + (studentMarks * bonusMarks) + "\n" +
    "Division: " + (studentMarks / bonusMarks) + "\n" +
    "Comparison: " + (studentMarks > 80) + "\n" +
    "Logical: " + (studentMarks > 80 && bonusMarks > 0)
);


// 2.5 SEPARATORS

console.log("\n===== SEPARATORS =====");

let tokenStudent = {
    name: "Jahnavi",
    age: 21,
    college: "SRGEC"
};

console.log(tokenStudent.name);
console.log(tokenStudent.age);

displayOutput(
    "5. Separators",
    "Separators organize JavaScript code.\n" +
    "Examples: { } ( ) , . : ;\n" +
    "Student Name: " + tokenStudent.name + "\n" +
    "Age: " + tokenStudent.age
);


// 2.6 COMMENTS

console.log("\n===== COMMENTS =====");

// This is a single-line comment.

/*
This is a multi-line comment.
It explains the purpose of the code.
*/

console.log("Comments are used to explain code.");

displayOutput(
    "6. Comments",
    "Single-line comment: //\n" +
    "Multi-line comment: /* */\n" +
    "Comments explain code and are not executed."
);


// ================================================
// 3. VARIABLES - VAR, LET AND CONST
// ================================================


// 3.1 VAR EXAMPLE

console.log("\n===== VAR EXAMPLE =====");

var varStudentName = "Jahnavi";

console.log("Original Name:", varStudentName);

// Reassignment

varStudentName = "Priya";

console.log("After Reassignment:", varStudentName);

// Redeclaration

var varStudentName = "Divya";

console.log("After Redeclaration:", varStudentName);

displayOutput(
    "7. VAR Example",
    "Original Name: Jahnavi\n" +
    "After Reassignment: Priya\n" +
    "After Redeclaration: Divya\n" +
    "var allows reassignment and redeclaration."
);


// 3.2 LET EXAMPLE

console.log("\n===== LET EXAMPLE =====");

let letStudentMarks = 85;

console.log("Original Marks:", letStudentMarks);

// Reassignment

letStudentMarks = 90;

console.log("After Reassignment:", letStudentMarks);

// Redeclaration is not allowed in the same scope.

// let letStudentMarks = 95;

displayOutput(
    "8. LET Example",
    "Original Marks: 85\n" +
    "After Reassignment: 90\n" +
    "let allows reassignment but not redeclaration in the same scope."
);


// 3.3 CONST EXAMPLE

console.log("\n===== CONST EXAMPLE =====");

const constStudentCollege = "SRGEC";

console.log("College Name:", constStudentCollege);

// Reassignment is not allowed.

// constStudentCollege = "ABC College";

// Redeclaration is also not allowed.

// const constStudentCollege = "ABC";

displayOutput(
    "9. CONST Example",
    "College Name: " + constStudentCollege + "\n" +
    "const does not allow reassignment or redeclaration in the same scope."
);


// 3.4 BLOCK SCOPE

console.log("\n===== BLOCK SCOPE =====");

if (true) {

    var blockAge = 21;

    let blockBranch = "CSE";

    const blockYear = 4;

}

console.log("Student Age:", blockAge);

// let and const cannot be accessed outside the block.

// console.log(blockBranch);
// console.log(blockYear);

displayOutput(
    "10. Block Scope",
    "Student Age: " + blockAge + "\n" +
    "var is accessible outside the block.\n" +
    "let and const are limited to the block."
);


// ================================================
// 4. HOISTING IN JAVASCRIPT
// ================================================


// 4.1 VAR HOISTING

console.log("\n===== VAR HOISTING =====");

console.log("Before Declaration:", hoistedStudent);

var hoistedStudent = "Jahnavi";

console.log("After Declaration:", hoistedStudent);

displayOutput(
    "11. Hoisting with var",
    "Before Declaration: undefined\n" +
    "After Declaration: Jahnavi\n" +
    "var declarations are hoisted and initialized with undefined."
);


// 4.2 LET HOISTING

console.log("\n===== LET HOISTING =====");

try {

    console.log(letHoistedStudent);

} catch (error) {

    console.log("Error:", error.name);
}

let letHoistedStudent = "Jahnavi";

console.log("After Declaration:", letHoistedStudent);

displayOutput(
    "12. Hoisting with let",
    "Access before declaration: ReferenceError\n" +
    "After Declaration: " + letHoistedStudent + "\n" +
    "let is hoisted but remains in the Temporal Dead Zone until initialization."
);


// 4.3 CONST HOISTING

console.log("\n===== CONST HOISTING =====");

try {

    console.log(constHoistedCollege);

} catch (error) {

    console.log("Error:", error.name);
}

const constHoistedCollege = "SRGEC";

console.log("After Declaration:", constHoistedCollege);

displayOutput(
    "13. Hoisting with const",
    "Access before declaration: ReferenceError\n" +
    "After Declaration: " + constHoistedCollege + "\n" +
    "const remains in the Temporal Dead Zone until initialization."
);


// ================================================
// 5. JAVASCRIPT DATA TYPES
// ================================================

console.log("\n===== JAVASCRIPT DATA TYPES =====");


// NUMBER

let dataNumber = 85;


// STRING

let dataString = "Jahnavi";


// BOOLEAN

let dataBoolean = true;


// UNDEFINED

let dataUndefined;


// NULL

let dataNull = null;


// BIGINT

let dataBigInt = 12345678901234567890n;


// SYMBOL

let dataSymbol = Symbol("studentID");


// OBJECT

let dataObject = {
    name: "Jahnavi",
    branch: "CSE",
    marks: 85
};


// Display values and their types

console.log("Number:", dataNumber, typeof dataNumber);

console.log("String:", dataString, typeof dataString);

console.log("Boolean:", dataBoolean, typeof dataBoolean);

console.log("Undefined:", dataUndefined, typeof dataUndefined);

console.log("Null:", dataNull, typeof dataNull);

console.log("BigInt:", dataBigInt, typeof dataBigInt);

console.log("Symbol:", dataSymbol, typeof dataSymbol);

console.log("Object:", dataObject, typeof dataObject);


// Display data types on webpage

displayOutput(
    "14. JavaScript Data Types",
    "Number: " + dataNumber + " - " + typeof dataNumber + "\n" +
    "String: " + dataString + " - " + typeof dataString + "\n" +
    "Boolean: " + dataBoolean + " - " + typeof dataBoolean + "\n" +
    "Undefined: " + dataUndefined + " - " + typeof dataUndefined + "\n" +
    "Null: " + dataNull + " - " + typeof dataNull +
    " (typeof null returns object)" + "\n" +
    "BigInt: " + dataBigInt + " - " + typeof dataBigInt + "\n" +
    "Symbol: " + String(dataSymbol) + " - " + typeof dataSymbol + "\n" +
    "Object: " + JSON.stringify(dataObject) + " - " + typeof dataObject
);


// ================================================
// 6. ARRAYS AND BUILT-IN ARRAY METHODS
// ================================================

console.log("\n===== ARRAY METHODS =====");

// Original array containing 10 students

let studentNames = [
    "Jahnavi",
    "Priya",
    "Rahul",
    "Divya",
    "Arun",
    "Sneha",
    "Kiran",
    "Meena",
    "Ravi",
    "Anjali"
];

console.log("Original Student Array:", studentNames);


// 6.1 PUSH()

let pushArray = [...studentNames];

console.log("Before push:", pushArray);

pushArray.push("Suresh");

console.log("After push:", pushArray);

displayOutput(
    "15. push()",
    "Before: " + studentNames.join(", ") +
    "\nAfter: " + pushArray.join(", ") +
    "\npush() adds an element at the end."
);


// 6.2 POP()

let popArray = [...studentNames];

console.log("Before pop:", popArray);

let removedStudent = popArray.pop();

console.log("Removed Student:", removedStudent);

console.log("After pop:", popArray);

displayOutput(
    "16. pop()",
    "Removed Student: " + removedStudent +
    "\nAfter: " + popArray.join(", ") +
    "\npop() removes the last element."
);


// 6.3 SHIFT()

let shiftArray = [...studentNames];

console.log("Before shift:", shiftArray);

let firstStudent = shiftArray.shift();

console.log("Removed Student:", firstStudent);

console.log("After shift:", shiftArray);

displayOutput(
    "17. shift()",
    "Removed Student: " + firstStudent +
    "\nAfter: " + shiftArray.join(", ") +
    "\nshift() removes the first element."
);


// 6.4 UNSHIFT()

let unshiftArray = [...studentNames];

console.log("Before unshift:", unshiftArray);

unshiftArray.unshift("Suresh");

console.log("After unshift:", unshiftArray);

displayOutput(
    "18. unshift()",
    "Before: " + studentNames.join(", ") +
    "\nAfter: " + unshiftArray.join(", ") +
    "\nunshift() adds an element at the beginning."
);


// 6.5 SLICE()

let sliceArray = studentNames.slice(1, 5);

console.log("Original Array:", studentNames);

console.log("After slice:", sliceArray);

displayOutput(
    "19. slice()",
    "Original: " + studentNames.join(", ") +
    "\nSelected Elements: " + sliceArray.join(", ") +
    "\nslice() returns selected elements without changing the original array."
);


// 6.6 SPLICE()

let spliceArray = [...studentNames];

console.log("Before splice:", spliceArray);

// Remove 2 elements starting from index 2

let removedNames = spliceArray.splice(2, 2);

console.log("Removed Elements:", removedNames);

console.log("After splice:", spliceArray);

displayOutput(
    "20. splice()",
    "Removed Elements: " + removedNames.join(", ") +
    "\nAfter: " + spliceArray.join(", ") +
    "\nsplice() adds or removes elements from an array."
);


// 6.7 INDEXOF()

let studentIndex = studentNames.indexOf("Divya");

console.log("Index of Divya:", studentIndex);

displayOutput(
    "21. indexOf()",
    "Index of Divya: " + studentIndex +
    "\nindexOf() returns the position of an element."
);


// 6.8 INCLUDES()

let checkStudent = studentNames.includes("Rahul");

console.log("Is Rahul Present?", checkStudent);

displayOutput(
    "22. includes()",
    "Is Rahul Present? " + checkStudent +
    "\nincludes() checks whether an element exists."
);


// 6.9 JOIN()

let joinedNames = studentNames.join(" | ");

console.log("Joined Student Names:", joinedNames);

displayOutput(
    "23. join()",
    "Joined Names: " + joinedNames +
    "\njoin() converts array elements into a string."
);


// 6.10 CONCAT()

let newStudents = ["Vijay", "Harsha"];

let combinedStudents = studentNames.concat(newStudents);

console.log("Original Array:", studentNames);

console.log("New Array:", newStudents);

console.log("After concat:", combinedStudents);

displayOutput(
    "24. concat()",
    "Original: " + studentNames.join(", ") +
    "\nNew Students: " + newStudents.join(", ") +
    "\nCombined: " + combinedStudents.join(", ") +
    "\nconcat() combines two or more arrays."
);


// 6.11 REVERSE()

let reverseArray = [...studentNames];

console.log("Before reverse:", reverseArray);

reverseArray.reverse();

console.log("After reverse:", reverseArray);

displayOutput(
    "25. reverse()",
    "Before: " + studentNames.join(", ") +
    "\nAfter: " + reverseArray.join(", ") +
    "\nreverse() reverses the order of elements."
);


// 6.12 SORT()

let sortArray = [...studentNames];

console.log("Before sort:", sortArray);

sortArray.sort();

console.log("After sort:", sortArray);

displayOutput(
    "26. sort()",
    "Before: " + studentNames.join(", ") +
    "\nAfter: " + sortArray.join(", ") +
    "\nsort() arranges names alphabetically."
);


// 6.13 FOREACH()

console.log("Using forEach:");

let forEachResult = "";

studentNames.forEach(function(name) {

    console.log(name);

    forEachResult += name + "\n";

});

displayOutput(
    "27. forEach()",
    forEachResult +
    "forEach() executes a function for each array element."
);


// 6.14 MAP()

let upperCaseNames = studentNames.map(function(name) {

    return name.toUpperCase();

});

console.log("Original Names:", studentNames);

console.log("Uppercase Names:", upperCaseNames);

displayOutput(
    "28. map()",
    "Original: " + studentNames.join(", ") +
    "\nUppercase: " + upperCaseNames.join(", ") +
    "\nmap() creates a new array by transforming elements."
);


// 6.15 FILTER()

let longNames = studentNames.filter(function(name) {

    return name.length > 5;

});

console.log("Original Names:", studentNames);

console.log("Names with more than 5 letters:", longNames);

displayOutput(
    "29. filter()",
    "Original: " + studentNames.join(", ") +
    "\nNames with more than 5 letters: " + longNames.join(", ") +
    "\nfilter() returns elements that satisfy a condition."
);


// 6.16 FIND()

let foundStudent = studentNames.find(function(name) {

    return name.startsWith("S");

});

console.log("Found Student:", foundStudent);

displayOutput(
    "30. find()",
    "First name starting with S: " + foundStudent +
    "\nfind() returns the first element that satisfies a condition."
);


// ================================================
// END OF DAY 4 PRACTICAL TASK
// ================================================

console.log("\n===== DAY 4 TASK COMPLETED =====");

displayOutput(
    "Task Completed",
    "All JavaScript fundamentals have been demonstrated successfully.\n" +
    "Student Information Management System"
);
