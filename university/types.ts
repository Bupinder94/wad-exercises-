export interface Student {
    id: string | number;   // id can be string or number
    name: string;          // student name
    course: string;        // course name
    email?: string;        // optional email
}