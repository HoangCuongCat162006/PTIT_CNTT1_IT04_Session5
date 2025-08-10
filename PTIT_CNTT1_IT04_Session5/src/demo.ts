class Person{
    name:string;
    dateOfBirth:string;
    email:string;

    constructor ( name:string,dateOfBirth:string,email:string){
        this.name=name;
        this.dateOfBirth=dateOfBirth;
        this.email=email;
    }
}
class Employes extends Person{
    employesCode:string;
    salary:number;
    constructor(
        name:string,
        dateOfBirth:string,
        email:string,
        employesCode:string,
        salary:number,
    ){
        super(name,dateOfBirth,email);
        this.employesCode=employesCode;
        this.salary=salary;
    }
}

const emp = new Employes("Cat", "01/06/2006", "Cat@example.com", "E001", 50000);
console.log(emp);

