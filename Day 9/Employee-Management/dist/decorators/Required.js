"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
function Required(target, propertyName) {
    let value;
    const getter = function () {
        return value;
    };
    const setter = function (newValue) {
        if (newValue === undefined ||
            newValue === null ||
            newValue === "") {
            console.log(`Validation Error: ${propertyName} is required.`);
        }
        else {
            console.log(`Validation Success: ${propertyName} is valid.`);
        }
        value = newValue;
    };
    Object.defineProperty(target, propertyName, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true
    });
}
