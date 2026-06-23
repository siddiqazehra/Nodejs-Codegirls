class Vehicle {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
  }

  start() {
    console.log("Vehicle Started");
  }
}

class Car extends Vehicle {
  constructor(brand, model, fuelType) {
    super(brand, model);
    this.fuelType = fuelType;
  }

  carInfo() {
    console.log(`Brand: ${this.brand}`);
    console.log(`Model: ${this.model}`);
    console.log(`Fuel Type: ${this.fuelType}`);
  }
}

const myCar = new Car("Toyota", "Corolla", "Petrol");
myCar.start();
myCar.carInfo();
