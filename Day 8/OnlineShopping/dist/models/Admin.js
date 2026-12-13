"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.products = [];
    }
    // Method overriding
    displayRole() {
        console.log("Role: Admin");
        console.log("Account Status: " + this.accountStatus);
    }
    // Add product
    addProduct(product) {
        this.products.push(product);
        console.log(product.getProductName() + " added successfully.");
    }
    // Update product
    updateProduct(productId, productName, price) {
        let product = this.products.find(p => p.getProductId() === productId);
        if (product) {
            product.setProductName(productName);
            product.setPrice(price);
            console.log("Product updated successfully.");
        }
        else {
            console.log("Product not found!");
        }
    }
    // Delete product
    deleteProduct(productId) {
        const index = this.products.findIndex(p => p.getProductId() === productId);
        if (index !== -1) {
            const deletedProduct = this.products.splice(index, 1);
            console.log(deletedProduct[0].getProductName() +
                " deleted successfully.");
        }
        else {
            console.log("Product not found!");
        }
    }
    // Display all products
    displayProducts() {
        console.log("\nAdmin Product List:");
        for (let product of this.products) {
            product.displayProduct();
            console.log("-------------------");
        }
    }
    // Return products to customer
    getProducts() {
        return this.products;
    }
}
exports.Admin = Admin;
