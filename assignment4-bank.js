class BankAccount {
  constructor(accountHolder, balance) {
    this.accountHolder = accountHolder;
    this._balance = balance;
  }

  deposit(amount) {
    this._balance += amount;
    console.log(`Deposited: ${amount}. New balance: ${this._balance}`);
  }

  withdraw(amount) {
    if (amount > this._balance) {
      console.log("Insufficient funds!");
    } else {
      this._balance -= amount;
      console.log(`Withdrawn: ${amount}. Remaining: ${this._balance}`);
    }
  }

  get currentBalance() {
    return this._balance;
  }
}

class SavingsAccount extends BankAccount {
  constructor(accountHolder, balance, interestRate) {
    super(accountHolder, balance);
    this.interestRate = interestRate;
  }

  calculateInterest() {
    const interest = this._balance * (this.interestRate / 100);
    console.log(`Interest (${this.interestRate}%): ${interest}`);
    return interest;
  }
}

const acc = new SavingsAccount("Ali", 50000, 5);
acc.deposit(10000);
acc.withdraw(5000);
acc.withdraw(100000);
acc.calculateInterest();
console.log(`Current Balance: ${acc.currentBalance}`);
