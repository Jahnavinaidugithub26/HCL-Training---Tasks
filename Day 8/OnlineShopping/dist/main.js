"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("./models/Product");
const Customer_1 = require("./models/Customer");
const Admin_1 = require("./models/Admin");
const Storage_1 = require("./generics/Storage");
const ShoppingUtils_1 = require("./utils/ShoppingUtils");
// Creating Admin
console.log("===== ADMIN DETAILS =====");
const admin = new Admin_1.Admin(101, "Jahnavi", "jahnavi@gmail.com");
admin.login();
admin.displayRole();
// Admin adding products
console.log("\n===== ADDING PRODUCTS =====");
const product1 = new Product_1.Product(1, "Laptop", 50000);
const product2 = new Product_1.Product(2, "Mobile", 20000);
const product3 = new Product_1.Product(3, "Headphones", 2000);
admin.addProduct(product1);
admin.addProduct(product2);
admin.addProduct(product3);
// Display products
admin.displayProducts();
// Update product
console.log("\n===== UPDATING PRODUCT =====");
admin.updateProduct(2, "Smartphone", 25000);
admin.displayProducts();
// Delete product
console.log("\n===== DELETING PRODUCT =====");
admin.deleteProduct(3);
admin.displayProducts();
// Creating Customer
console.log("\n===== CUSTOMER DETAILS =====");
const customer = new Customer_1.Customer(201, "Rahul", "rahul@gmail.com");
customer.login();
customer.displayRole();
// Customer viewing products
console.log("\n===== CUSTOMER VIEW PRODUCTS =====");
customer.viewProducts(admin.getProducts());
// Method overloading
console.log("\n===== PLACING ORDERS =====");
// Order 1: Product name only
customer.placeOrder("Laptop");
// Order 2: Product name and quantity
customer.placeOrder("Smartphone", 2);
// Order 3: Product name, quantity and coupon
customer.placeOrder("Headphones", 2, "SAVE10");
// Generic storage for Products
console.log("\n===== PRODUCT STORAGE =====");
const productStorage = new Storage_1.Storage();
productStorage.addItem(product1);
productStorage.addItem(product2);
productStorage.addItem(product3);
console.log("All Stored Products:");
console.log(productStorage.getAllItems());
// Generic storage for Customers
console.log("\n===== CUSTOMER STORAGE =====");
const customerStorage = new Storage_1.Storage();
customerStorage.addItem(customer);
console.log(customerStorage.getItem(0));
// Generic storage for Orders
console.log("\n===== ORDER STORAGE =====");
const orderStorage = new Storage_1.Storage();
const order1 = {
    orderId: ShoppingUtils_1.ShoppingUtils.generateOrderId(),
    customerName: customer.name,
    productName: "Laptop",
    quantity: 1,
    totalAmount: ShoppingUtils_1.ShoppingUtils.calculateTotal(50000, 1)
};
const order2 = {
    orderId: ShoppingUtils_1.ShoppingUtils.generateOrderId(),
    customerName: customer.name,
    productName: "Smartphone",
    quantity: 2,
    totalAmount: ShoppingUtils_1.ShoppingUtils.calculateTotal(25000, 2)
};
orderStorage.addItem(order1);
orderStorage.addItem(order2);
console.log("All Orders:");
console.log(orderStorage.getAllItems());
// Display individual order
console.log("\n===== ORDER DETAILS =====");
console.log(orderStorage.getItem(0));
console.log(orderStorage.getItem(1));
// Namespace utility methods
console.log("\n===== SHOPPING UTILITIES =====");
console.log("Total Amount: Rs." +
    ShoppingUtils_1.ShoppingUtils.calculateTotal(1000, 3));
console.log("Amount After 10% Discount: Rs." +
    ShoppingUtils_1.ShoppingUtils.calculateDiscount(3000, 10));
console.log("Generated Order ID: " +
    ShoppingUtils_1.ShoppingUtils.generateOrderId());
console.log("\n===== APPLICATION COMPLETED =====");
