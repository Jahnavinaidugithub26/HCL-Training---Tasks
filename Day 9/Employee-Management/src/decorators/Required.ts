
export function Required(
    target: any,
    propertyName: string
): void {

    let value: any;

    const getter = function () {
        return value;
    };

    const setter = function (newValue: any) {

        if (
            newValue === undefined ||
            newValue === null ||
            newValue === ""
        ) {

            console.log(
                `Validation Error: ${propertyName} is required.`
            );

        } else {

            console.log(
                `Validation Success: ${propertyName} is valid.`
            );

        }

        value = newValue;

    };

    Object.defineProperty(
        target,
        propertyName,
        {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        }
    );

}
