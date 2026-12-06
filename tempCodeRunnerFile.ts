function convt() {
    try {
        let re = JSON.parse('hello');
        console.log(re);
    } catch (error) {
        console.log(error);
    }
}

convt();
console.log('done');