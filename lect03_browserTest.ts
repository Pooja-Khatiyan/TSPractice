import { ENV, BROWSERS } from './lect03_enumTest'

let browserName = 'chrome';

switch (browserName) {
    case (BROWSERS.CHROME):
        console.log('launch chrome');
        break;
    case (BROWSERS.FIREFOX):
        console.log('launch ff');
        break;
    case (BROWSERS.EDGE):
        console.log('launch edge');
        break;
    default:
        console.log('invalid browser');
        break;
}