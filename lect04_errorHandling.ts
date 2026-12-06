function div(a: number, b: number): number {
    if (b === 0) {
        throw new Error('can not divide by zero');
    }
    return a / b;
}

console.log(div(10, 10));

function parse() {

    try {
        let val = JSON.parse('hello js');
        console.log(val);
    } catch (error) {
        console.log(error);
    }
}

parse();
console.log('error handling is done');

function m1(): never {
    throw new Error('throw the error...');
}

m1();


