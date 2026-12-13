
import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {

    private products: Product[];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
        this.products = [];
    }

    // Method overriding

    public displayRole(): void {
        console.log("Role: Admin");
        console.log("Account Status: " + this.accountStatus);
    }

    // Add product

    public addProduct(product: Product): void {

        this.products.push(product);

        console.log(product.getProductName() + " added successfully.");
    }

    // Update product

    public updateProduct(
        productId: number,
        productName: string,
        price: number
    ): void {

        let product = this.products.find(
            p => p.getProductId() === productId
        );

        if (product) {

            product.setProductName(productName);
            product.setPrice(price);

            console.log("Product updated successfully.");

        } else {

            console.log("Product not found!");
        }
    }

    // Delete product

    public deleteProduct(productId: number): void {

        const index = this.products.findIndex(
            p => p.getProductId() === productId
        );

        if (index !== -1) {

            const deletedProduct = this.products.splice(index, 1);

            console.log(
                deletedProduct[0].getProductName() +
                " deleted successfully."
            );

        } else {

            console.log("Product not found!");
        }
    }

    // Display all products

    public displayProducts(): void {

        console.log("\nAdmin Product List:");

        for (let product of this.products) {
            product.displayProduct();
            console.log("-------------------");
        }
    }

    // Return products to customer

    public getProducts(): Product[] {
        return this.products;
    }
}
