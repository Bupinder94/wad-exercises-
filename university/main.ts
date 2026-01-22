// main.ts
import { Student } from "./types";

// Function to print student info
function printStudent(student: Student): void {
    console.log(`ID: ${student.id}`);
    console.log(`Name: ${student.name}`);
    console.log(`Course: ${student.course}`);
    console.log(`Email: ${student.email ?? "no email provided"}`);
    console.log("----------");
}

// Create two students
const student1: Student = {
    id: 101,
    name: "Alice",
    course: "Music Theory",
    email: "alice@example.com"
};

const student2: Student = {
    id: "S102",
    name: "Bob",
    course: "Evening Class"
    // no email provided
};

// Print the students
printStudent(student1);
printStudent(student2);

