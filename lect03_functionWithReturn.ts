function launchBrowser(name: string): boolean {
    switch (name.toLowerCase().trim()) {
        case 'ie':
            console.log('ie is launched');
            return true;
        case 'chrome':
            console.log('ie is launched');
            return true;
        default:
            console.log('invalid browser is name is entered...', name);
            return false;
    }
}
let isLaunched = launchBrowser('IE');

function getNumber(): Promise<number> {
    return Promise.resolve(100);
}

function getName(): Promise<string> {
    return Promise.resolve('Pooja');
}

getNumber().then((result) => {
    console.log(result);
});

getName().then((result) => {
    console.log(result);
});

type userType = { name: string, age: number };
function getUserData(): Promise<userType> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let user = {
                name: 'Pooja',
                age: 36
            };
            resolve(user);
        }, 3000);
    });
}

//getUserData().then((myUser) => { console.log(myUser) });
//instead of using then, we can also use the async function

async function myUserData() {
    let user = await getUserData();
    console.log(user);
}
myUserData();



function click(ele: string): Promise<void> {
    console.log('click on element', ele);
    return Promise.resolve();
}

async function doClick(ele: string) {
    await click(ele);
}

doClick('loginBtn');


