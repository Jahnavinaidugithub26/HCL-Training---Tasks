
export namespace ShoppingUtils {

    // Calculate discount

    export function calculateDiscount(
        amount: number,
        discountPercentage: number
    ): number {

        let discount = amount * discountPercentage / 100;

        return amount - discount;
    }

    // Calculate total amount

    export function calculateTotal(
        price: number,
        quantity: number
    ): number {

        return price * quantity;
    }

    // Generate unique order ID

    let orderCounter: number = 1000;

    export function generateOrderId(): string {

        orderCounter++;

        return "ORD" + orderCounter;
    }
}
