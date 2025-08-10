"use strict";
class Student {
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    display() {
        console.log(`ID : ${this.id}`);
        console.log(`Age: ${this.age}`);
        console.log(`Email : ${this.email}`);
    }
}
const students = [];
students.push(new Student(2, 19, "Cat@gmail.com"));
for (const student of students) {
    student.display();
}
