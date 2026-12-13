
export class Product {

    private productId: number;
    private productName: string;
    private price: number;

    constructor(productId: number, productName: string, price: number) {
        this.productId = productId;
        this.productName = productName;
        this.price = 0;
        this.setPrice(price);
    }

    // Getter methods

    public getProductId(): number {
        return this.productId;
    }

    public getProductName(): string {
        return this.productName;
    }

    public getPrice(): number {
        return this.price;
    }

    // Setter methods

    public setProductName(productName: string): void {
        this.productName = productName;
    }

    public setPrice(price: number): void {

        if (price < 0) {
            throw new Error("Product price cannot be negative.");
        }

        this.price = price;
    }

    public displayProduct(): void {
        console.log("Product ID: " + this.productId);
        console.log("Product Name: " + this.productName);
        console.log("Price: Rs." + this.price);
    }
}
