"use strict";
class Vehicle {
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    displayInfo() {
        console.log(`Tên phương tiện : ${this.name}`);
        console.log(`Nam san xuat : ${this.year}`);
        console.log(`Hang xe : ${this.company}`);
    }
}
const vehicle1 = new Vehicle("Oto", 2020, "Toyota");
vehicle1.displayInfo();
