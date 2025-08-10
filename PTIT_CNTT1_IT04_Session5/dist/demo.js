"use strict";
class Person {
    constructor(name, dateOfBirth, email) {
        this.name = name;
        this.dateOfBirth = dateOfBirth;
        this.email = email;
    }
}
class Employes extends Person {
    constructor(name, dateOfBirth, email, employesCode, salary) {
        super(name, dateOfBirth, email);
        this.employesCode = employesCode;
        this.salary = salary;
    }
}
const emp = new Employes("Cat", "01/06/2006", "Cat@example.com", "E001", 50000);
console.log(emp);
