class Student {
    id:number;
    age:number;
    email:string;

    constructor(id:number,age:number,email:string){
        this.id=id;
        this.age=age;
        this.email=email;
    }

    display():void {
        console.log(`ID : ${this.id}`);
        console.log(`Age: ${this.age}`);
        console.log(`Email : ${this.email}`); 
    }

}

const students:Student[]=[];

students.push(new Student(2,19,"Cat@gmail.com"));

for(const student of students){
    student.display();
}