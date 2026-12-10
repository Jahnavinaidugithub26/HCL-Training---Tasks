export {};
// ========================================
// EXAMPLE 1: ONLINE PAYMENT APPLICATION
// ========================================

// Customer class
class Customer {
    customerId: number;
    name: string;

    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }

    makePayment(payment: Payment): void {
        console.log("\nCustomer:", this.name);
        payment.pay();
    }
}

// Parent Payment class
class Payment {
    amount: number;

    constructor(amount: number) {
        this.amount = amount;
    }

    pay(): void {
        console.log("Processing payment...");
    }
}

// UPI class
class UPI extends Payment {
    upiId: string;

    constructor(amount: number, upiId: string) {
        super(amount);
        this.upiId = upiId;
    }

    override pay(): void {
        console.log("Payment through UPI.");
        console.log("UPI ID:", this.upiId);
        console.log("Amount:", this.amount);
        console.log("UPI payment successful.");
    }
}

// CreditCard class
class CreditCard extends Payment {
    cardNumber: number;

    constructor(amount: number, cardNumber: number) {
        super(amount);
        this.cardNumber = cardNumber;
    }

    override pay(): void {
        console.log("Payment through Credit Card.");
        console.log("Card Number:", this.cardNumber);
        console.log("Amount:", this.amount);
        console.log("Credit Card payment successful.");
    }
}

// NetBanking class
class NetBanking extends Payment {
    bankName: string;

    constructor(amount: number, bankName: string) {
        super(amount);
        this.bankName = bankName;
    }

    override pay(): void {
        console.log("Payment through Net Banking.");
        console.log("Bank Name:", this.bankName);
        console.log("Amount:", this.amount);
        console.log("Net Banking payment successful.");
    }
}

// ========================================
// EXAMPLE 2: FOOD DELIVERY APPLICATION
// ========================================

// Customer class
class FoodCustomer {
    customerId: number;
    name: string;

    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }

    placeOrder(restaurant: Restaurant): void {
        console.log("\nCustomer:", this.name);
        restaurant.prepareFood();
    }
}

// Parent Restaurant class
class Restaurant {
    restaurantName: string;

    constructor(restaurantName: string) {
        this.restaurantName = restaurantName;
    }

    prepareFood(): void {
        console.log("Preparing food...");
    }
}

// PizzaRestaurant class
class PizzaRestaurant extends Restaurant {
    pizzaType: string;

    constructor(restaurantName: string, pizzaType: string) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }

    override prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Pizza:", this.pizzaType);
    }
}

// BiryaniRestaurant class
class BiryaniRestaurant extends Restaurant {
    biryaniType: string;

    constructor(restaurantName: string, biryaniType: string) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }

    override prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Biryani:", this.biryaniType);
    }
}

// BurgerRestaurant class
class BurgerRestaurant extends Restaurant {
    burgerType: string;

    constructor(restaurantName: string, burgerType: string) {
        super(restaurantName);
        this.burgerType = burgerType;
    }

    override prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Burger:", this.burgerType);
    }
}

// ========================================
// RUNTIME POLYMORPHISM OUTPUT
// ========================================

console.log("\nRUNTIME POLYMORPHISM - ONLINE PAYMENT");

const customer1 = new Customer(101, "Rahul");

const payment1: Payment = new UPI(1500, "rahul@upi");
const payment2: Payment = new CreditCard(2500, 123456789);
const payment3: Payment = new NetBanking(3000, "SBI");

customer1.makePayment(payment1);
customer1.makePayment(payment2);
customer1.makePayment(payment3);

console.log("\nRUNTIME POLYMORPHISM - FOOD DELIVERY");

const foodCustomer = new FoodCustomer(201, "Priya");

const restaurant1: Restaurant =
    new PizzaRestaurant("Pizza House", "Margherita");

const restaurant2: Restaurant =
    new BiryaniRestaurant("Biryani Corner", "Chicken Biryani");

const restaurant3: Restaurant =
    new BurgerRestaurant("Burger Point", "Cheese Burger");

foodCustomer.placeOrder(restaurant1);
foodCustomer.placeOrder(restaurant2);
foodCustomer.placeOrder(restaurant3);
