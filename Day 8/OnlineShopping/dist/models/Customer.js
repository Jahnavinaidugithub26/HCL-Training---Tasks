"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
    }
    // Method overriding
    displayRole() {
        console.log("Role: Customer");
        console.log("Account Status: " + this.accountStatus);
    }
    // View available products
    viewProducts(products) {
        console.log("\nAvailable Products:");
        for (let product of products) {
            product.displayProduct();
            console.log("-------------------");
        }
    }
    // Method implementation
    placeOrder(productName, quantity = 1, couponCode) {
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
        let total = ShoppingUtils_1.ShoppingUtils.calculateTotal(price, quantity);
        console.log("\nOrder Details:");
        console.log("Product Name: " + productName);
        console.log("Quantity: " + quantity);
        if (couponCode) {
            console.log("Coupon Code: " + couponCode);
            if (couponCode === "SAVE10") {
                total = ShoppingUtils_1.ShoppingUtils.calculateDiscount(total, 10);
            }
        }
        console.log("Final Amount: Rs." + total);
        console.log("Order placed successfully!");
    }
}
exports.Customer = Customer;
