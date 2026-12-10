
// First interface
interface Camera {
    takePhoto(): void;
    recordVideo(): void;
}

// Second interface
interface MusicPlayer {
    playMusic(): void;
    stopMusic(): void;
}

// Class implementing two interfaces
class SmartPhone implements Camera, MusicPlayer {
    brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }

    makeCall(): void {
        console.log(this.brand, "is making a call.");
    }

    takePhoto(): void {
        console.log("Photo captured successfully.");
    }

    recordVideo(): void {
        console.log("Video recording started.");
    }

    playMusic(): void {
        console.log("Music is playing.");
    }

    stopMusic(): void {
        console.log("Music stopped.");
    }
}

// Third interface
interface Printable {
    printReceipt(): void;
}

// Fourth interface
interface Refundable {
    processRefund(): void;
}

// Class implementing two interfaces
class Payment implements Printable, Refundable {
    amount: number;
    transactionId: string;

    constructor(amount: number, transactionId: string) {
        this.amount = amount;
        this.transactionId = transactionId;
    }

    makePayment(): void {
        console.log("Payment successful.");
        console.log("Amount:", this.amount);
        console.log("Transaction ID:", this.transactionId);
    }

    printReceipt(): void {
        console.log("Payment receipt printed.");
    }

    processRefund(): void {
        console.log("Refund processed successfully.");
    }
}

// Creating objects
const phone = new SmartPhone("Samsung");

console.log("\nMULTIPLE INHERITANCE - SMARTPHONE");

phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();

const payment = new Payment(2500, "TXN1001");

console.log("\nMULTIPLE INHERITANCE - PAYMENT");

payment.makePayment();
payment.printReceipt();
payment.processRefund();
