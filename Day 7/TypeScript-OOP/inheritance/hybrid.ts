
// ========================================
// DIAGRAM 1: UNIVERSITY MANAGEMENT SYSTEM
// ========================================

// Base class
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayDetails(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

// Student class
class Student extends Person {
    rollNo: number;

    constructor(name: string, age: number, rollNo: number) {
        super(name, age);
        this.rollNo = rollNo;
    }

    attendClass(): void {
        console.log(this.name, "is attending class.");
        console.log("Roll Number:", this.rollNo);
    }
}

// Teacher class
class Teacher extends Person {
    subject: string;

    constructor(name: string, age: number, subject: string) {
        super(name, age);
        this.subject = subject;
    }

    teach(): void {
        console.log(this.name, "is teaching", this.subject);
    }
}

// Interface
interface Researcher {
    conductResearch(): void;
}

// ResearchStudent extends Student and implements Researcher
class ResearchStudent extends Student implements Researcher {
    researchTopic: string;

    constructor(
        name: string,
        age: number,
        rollNo: number,
        researchTopic: string
    ) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }

    submitThesis(): void {
        console.log("Thesis submitted on:", this.researchTopic);
    }

    conductResearch(): void {
        console.log("Research conducted on:", this.researchTopic);
    }
}

// ========================================
// DIAGRAM 2: E-COMMERCE APPLICATION
// ========================================

// Base class
class User {
    userId: number;
    name: string;

    constructor(userId: number, name: string) {
        this.userId = userId;
        this.name = name;
    }

    login(): void {
        console.log(this.name, "logged in successfully.");
    }

    logout(): void {
        console.log(this.name, "logged out.");
    }
}

// Customer class
class Customer extends User {
    placeOrder(): void {
        console.log(this.name, "placed an order.");
    }

    viewOrders(): void {
        console.log("Displaying orders for", this.name);
    }
}

// Seller class
class Seller extends User {
    addProduct(): void {
        console.log(this.name, "added a product.");
    }

    manageProducts(): void {
        console.log(this.name, "is managing products.");
    }
}

// PremiumCustomer class
class PremiumCustomer extends Customer {
    discount: number;

    constructor(userId: number, name: string, discount: number) {
        super(userId, name);
        this.discount = discount;
    }

    applyDiscount(): void {
        console.log("Premium Discount:", this.discount + "%");
    }
}

// Interface
interface Payable {
    makePayment(): void;
}

// PremiumBuyer class
class PremiumBuyer extends PremiumCustomer implements Payable {
    membership: string;

    constructor(
        userId: number,
        name: string,
        discount: number,
        membership: string
    ) {
        super(userId, name, discount);
        this.membership = membership;
    }

    buyProduct(): void {
        console.log(this.name, "bought a product.");
        console.log("Membership:", this.membership);
    }

    makePayment(): void {
        console.log(this.name, "completed the payment.");
    }
}

// ========================================
// CREATING OBJECTS AND CALLING METHODS
// ========================================

console.log("\nHYBRID INHERITANCE - UNIVERSITY");

const student = new Student("Ravi", 21, 101);
student.displayDetails();
student.attendClass();

const teacher = new Teacher("Suresh", 40, "Mathematics");
teacher.displayDetails();
teacher.teach();

const researcher = new ResearchStudent(
    "Priya",
    24,
    201,
    "Machine Learning"
);

researcher.displayDetails();
researcher.attendClass();
researcher.submitThesis();
researcher.conductResearch();

console.log("\nHYBRID INHERITANCE - E-COMMERCE");

const customer = new Customer(1, "Arun");
customer.login();
customer.placeOrder();
customer.viewOrders();
customer.logout();

const seller = new Seller(2, "Kiran");
seller.login();
seller.addProduct();
seller.manageProducts();
seller.logout();

const premium = new PremiumCustomer(3, "Meena", 15);
premium.login();
premium.placeOrder();
premium.applyDiscount();

const buyer = new PremiumBuyer(4, "Divya", 20, "Gold");
buyer.login();
buyer.buyProduct();
buyer.applyDiscount();
buyer.makePayment();
buyer.logout();
