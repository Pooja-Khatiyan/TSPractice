function printData(name: string, age?: number): void {
    console.log(name);
    console.log(age);
}

printData('Pooja');
printData('Priya', 35)


function launchBrowser(browser: string, headless?: boolean): boolean {
    if (headless) {
        console.log('run tcs in', browser, 'in', headless);
        return true;
    } else {
        console.log('run tcs in normal mode', browser);
        return true;
    }
}
let l = launchBrowser('chrome');
console.log(l);

function searchProduct(productName: string, color: string, price?: number, seller?: string): void {
    if (price && seller) {
        console.log('search the product based on :', productName, color, price, seller);
    } else if (price) {
        console.log('search the product based on :', productName, color, price);
    } else {
        console.log('search the product based on :', productName, color);
    }
}

searchProduct('imac', 'silver');


//prototype signature

function combination(a: string, b: number): string;
function combination(a: number, b: number): number;
function combination(a: string, b: string): string;
function combination(a: number, b: string): string;

function combination(a: any, b: any): any {
    return a + b;
}

console.log(combination(10, 20));
console.log(combination(10, 'pop'));
console.log(combination('pop', 20));
console.log(combination('js', 'ts'));
//console.log(combination(10, true));


