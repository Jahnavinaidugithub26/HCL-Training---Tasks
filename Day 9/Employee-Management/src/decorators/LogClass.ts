
export function LogClass(
    constructor: Function
): void {

    console.log(
        `Class Decorator: ${constructor.name} class has been decorated.`
    );

}
