class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  showDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`Salary: ${this.salary}`);
  }
}

class Manager extends Employee {
  constructor(name, salary, department) {
    super(name, salary);
    this.department = department;
  }

  manageTeam() {
    super.showDetails();
    console.log(`Department: ${this.department}`);
    console.log("Managing Team...");
  }
}

const mgr = new Manager("Ahmed", 100000, "Development");
mgr.manageTeam();
