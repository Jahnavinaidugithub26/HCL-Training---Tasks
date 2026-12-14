
export function LogMethod(
    target: any,
    propertyName: string,
    descriptor: PropertyDescriptor
): PropertyDescriptor {

    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {

        console.log(
            `Method Decorator: ${propertyName}() method executed.`
        );

        return originalMethod.apply(this, args);

    };

    return descriptor;
}
