class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    public printInfo(): void {
        console.log(`Tên: ${this.name}, Công ty: ${this.company}, Số điện thoại: ${this.phone}`);
    }
}
const emppt = new Employee("Cát", "Rikkrei Education", "0123456789");
emppt.printInfo();