"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    // Calculate discount
    function calculateDiscount(amount, discountPercentage) {
        let discount = amount * discountPercentage / 100;
        return amount - discount;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    // Calculate total amount
    function calculateTotal(price, quantity) {
        return price * quantity;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    // Generate unique order ID
    let orderCounter = 1000;
    function generateOrderId() {
        orderCounter++;
        return "ORD" + orderCounter;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
