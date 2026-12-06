let num: number = 10;
//num ='Pooja';
console.log(num);

let userName: string = 'Pooja';
console.log(userName);

let flag: boolean = true;
console.log(flag);

let name = null;
let x = undefined;

console.log(name, ":", x);

let distance = 10n;
console.log(distance);

let testData: any;
testData = 100;
testData = 'Pooja';
testData = 100n;
testData = true;
console.log(testData);
console.log(typeof testData);

let value: unknown;
value = 'SDET';
value = 10;
value = true;
value = 10n;
value = null;
console.log(typeof value);

function testing(): void {
    console.log("Hello Testing");
}

function stMarks(name: string): void {
    console.log(`${name} got marks : 98`);
}

testing();
stMarks('Pooja');

function throwElementError(locator: string): never {
    throw new Error(locator + " is not found error...");
}

function throwEnvNotFoundError(env: string): never {
    throw new Error(env + " is not found error...");
}

//throwElementError('loginBtn');
//throwEnvNotFoundError('staging');


let id: string | number | boolean;
id = '545rg';
console.log(typeof id);
id = 12334;
console.log(typeof id);
id = true;
console.log(typeof id);


let marks: number[] = [10, 30, 40, 90];
console.log(marks);
console.log(typeof marks);
console.log(marks.length);

let empName: string[] = ['ram', 'shyam', 'mohan', 'rohan'];
console.log(empName);
console.log(typeof empName);
console.log(empName.length);

let names: Array<string | number> = ['ram', 'shyam', 'mohan', 'sohan', 100];
console.log(names);
console.log(typeof names);
console.log(names.length);

//Object we used to define in jS

let jsUser = {
    name: 'Pooja',
    salary: 15.66,
    isActive: true,
    city: 'Noida'
};
console.log(jsUser);
console.log(jsUser.name);

let tsUser: { name: string, salary: number, isActive: boolean, city: string } = {
    name: 'Pooja',
    salary: 15.66,
    isActive: true,
    city: 'Noida'
}

console.log(tsUser);
console.log(tsUser.name);

//custom type
type userType = { readonly name: string, salary: number, isActive: boolean, city: string };
let newUser: userType = {
    name: 'Pooja',
    salary: 15.66,
    isActive: true,
    city: 'Noida'
};

//readonly behave like a const we can't manuplate it's value once defined
console.log(newUser);
newUser.salary = 21;
console.log(newUser.salary);
//newUser.name = 'Pooja Khatiyan';

type orderId = string | number;
let order: orderId = 1234;
order = '323242';
console.log(order);

type statusCode = string | number;
let responseStatusCode: statusCode = 200;
responseStatusCode = '200 OK';
console.log(responseStatusCode);




let userObj: { name: string, age: number, company: string } = {
    name: 'Pooja',
    age: 36,
    company: 'gooogle'
}
console.log(typeof userObj);