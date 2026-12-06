class User {

    public working(): void {
        console.log('working');
    }
    protected sleeping(): void {
        console.log('sleeping');
    }
    private trip(): void {
        console.log('trip');
    }


}

class Employee extends User{
    public walking():void{
        console.log('walking');
    }
}