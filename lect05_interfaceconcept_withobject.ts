
interface User {
    name: string,
    age: number,
    salary?: number,
    readonly companyName: string
    coding(): void;
    calSalary(): number;
}

let u1: User = {
    name: 'Pooja',
    age: 36,
    companyName: 'IBM',
    salary: 15.77,
    coding(): void {
        console.log(` ${this.name} coding`);
    },
    calSalary(): number {
        let breakdown = (this.salary ?? 0) + 1000;
        return breakdown;
    }
}

//console.log(u1);
u1.coding();
let l = u1.calSalary();
console.log(l);