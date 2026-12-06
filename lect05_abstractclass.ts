abstract class Page {
    abstract title(): void;
    abstract url(): void;

    constructor() {
        console.log('Page class constructor....');
    }
    pageLoading(): void {
        console.log('page is loding in the 5 sec');
    }

    footer(): void {
        console.log('we have 5 footers');
    }

}

class LoginPage extends Page {
    constructor() {
        console.log('Login Page Constructor');
        super();
    }
    override title(): void {
        console.log('login page title');
    }
    override url(): void {
        console.log('login page url');
    }

    doLogin(urername: string, password: string): void {
        console.log(urername, password, 'user is suceessfully logged in');
    }

    override pageLoading(): void {
        console.log('Login page took 15 sec to load');
    }
}

let lp: LoginPage = new LoginPage();
lp.pageLoading();
lp.title();