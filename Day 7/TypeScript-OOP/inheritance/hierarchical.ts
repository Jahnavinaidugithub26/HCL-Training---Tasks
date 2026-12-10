
// Parent class
class BankAccount {
    accountNumber: number;
    balance: number;

    constructor(accountNumber: number, balance: number) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    deposit(amount: number): void {
        this.balance += amount;
        console.log("Deposited:", amount);
        console.log("Updated Balance:", this.balance);
    }

    withdraw(amount: number): void {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn:", amount);
            console.log("Remaining Balance:", this.balance);
        } else {
            console.log("Insufficient balance.");
        }
    }
}

// First child class
class SavingsAccount extends BankAccount {
    interestRate: number;

    constructor(accountNumber: number, balance: number, interestRate: number) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }

    calculateInterest(): void {
        const interest = this.balance * this.interestRate / 100;
        console.log("Savings Account Interest:", interest);
    }
}

// Second child class
class CurrentAccount extends BankAccount {
    overdraftLimit: number;

    constructor(accountNumber: number, balance: number, overdraftLimit: number) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }

    checkOverdraft(): void {
        console.log("Overdraft Limit:", this.overdraftLimit);
        console.log("Available Amount:", this.balance + this.overdraftLimit);
    }
}

// Creating objects
const savings = new SavingsAccount(1001, 20000, 5);
const current = new CurrentAccount(2001, 15000, 5000);

console.log("\nHIERARCHICAL INHERITANCE");

console.log("\nSavings Account");
savings.deposit(2000);
savings.withdraw(1000);
savings.calculateInterest();

console.log("\nCurrent Account");
current.deposit(3000);
current.withdraw(2000);
current.checkOverdraft();
