class ElementError extends Error {
    constructor(msg: string) {
        super(msg);
    }
}

class BrowserError extends Error {
    constructor(message: string) {
        super(message);
    }
}

class FWError extends Error {
    constructor(message: string) {
        super(message);
    }
}

let browser = '676696';

switch (browser) {
    case 'chrome':
        console.log('launch the browser');
        break;

    default:
        console.log('plz pass the correct browser');
        throw new BrowserError('===invalid browser name=== ' + browser);
}

console.log('Enter the url');