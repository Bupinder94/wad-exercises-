"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Function to print student info
function printStudent(student) {
    var _a;
    console.log("ID: ".concat(student.id));
    console.log("Name: ".concat(student.name));
    console.log("Course: ".concat(student.course));
    console.log("Email: ".concat((_a = student.email) !== null && _a !== void 0 ? _a : "no email provided"));
    console.log("----------");
}
// Create two students
var student1 = {
    id: 101,
    name: "Alice",
    course: "Music Theory",
    email: "alice@example.com"
};
var student2 = {
    id: "S102",
    name: "Bob",
    course: "Evening Class"
    // no email provided
};
// Print the students
printStudent(student1);
printStudent(student2);
