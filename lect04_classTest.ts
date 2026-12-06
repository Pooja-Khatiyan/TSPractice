class Car {
    start() {
        console.log('Car---Start');
    }

    stop() {
        console.log('Car---Stop');
    }

    refuel() {
        console.log('Car---Refuel');
    }
}

class BMW extends Car {
    override start() {
        console.log('BMW---Start');
    }

    autoParking() {
        console.log('BMW---AutoParking');
    }
}
//top Casting is allowed 
let c1: Car = new BMW();

c1.start();
c1.stop();

//down Casting is not allowed

//let b1:BMW = new Car();

let b1: BMW = new BMW();
b1.autoParking();
b1.refuel();
b1.start();
b1.stop();