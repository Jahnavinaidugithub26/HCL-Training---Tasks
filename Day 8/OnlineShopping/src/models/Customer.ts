
import { User } from "./User";
import { Product } from "./Product";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Customer extends User {

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    // Method overriding

    public displayRole(): void {
        console.log("Role: Customer");
        console.log("Account Status: " + this.accountStatus);
    }

    // View available products

    public viewProducts(products: Product[]): void {

        console.log("\nAvailable Products:");

        for (let product of products) {
            product.displayProduct();
            console.log("-------------------");
        }
    }

    // Method overloading

    public placeOrder(productName: string): void;

    public placeOrder(productName: string, quantity: number): void;

    public placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;

    // Method implementation

    public placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        let price = 0;

        if (productName === "Laptop") {
            price = 50000;
        }
        else if (productName === "Smartphone") {
            price = 25000;
        }
        else if (productName === "Headphones") {
            price = 2000;
        }
        else {
            console.log("Product not found!");
            return;
        }

        let total = ShoppingUtils.calculateTotal(price, quantity);

        console.log("\nOrder Details:");
        console.log("Product Name: " + productName);
        console.log("Quantity: " + quantity);

        if (couponCode) {

            console.log("Coupon Code: " + couponCode);

            if (couponCode === "SAVE10") {
                total = ShoppingUtils.calculateDiscount(total, 10);
            }
        }

        console.log("Final Amount: Rs." + total);
        console.log("Order placed successfully!");
    }
}
