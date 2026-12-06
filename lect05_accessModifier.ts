class User {

    public testing(): void {
        console.log('testing');
    }

    private coding(): void {
        console.log('coding');
    }

    public doCoding() {
        this.coding();
    }
    protected management(): void {
        console.log('management');
    }
}

//outside the class
// let u1:User = new User();
// u1.testing();

class Employee extends User {
    public working(): void {
        console.log('working');
        this.management();
        this.testing();
    }

}
//outside the class
let e1: Employee = new Employee();
e1.testing();
e1.working();
e1.doCoding();