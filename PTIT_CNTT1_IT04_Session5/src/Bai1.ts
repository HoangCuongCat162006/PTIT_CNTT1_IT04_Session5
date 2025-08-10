class Vehicle {
    name:string;
    year:number;
    company:string;

    constructor(name:string,year:number,company:string){
        this.name=name;
        this.year=year;
        this.company=company;
    }

    displayInfo():void{
        console.log(`Tên phương tiện : ${this.name}`);
        console.log(`Nam san xuat : ${this.year}`);
        console.log(`Hang xe : ${this.company}`);
    }

}

const vehicle1 =new Vehicle("Oto",2020,"Toyota");

vehicle1.displayInfo();