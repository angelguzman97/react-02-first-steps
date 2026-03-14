import { describe, expect, test } from 'vitest';
import { add, divide, multiply, subtract } from './math.helper';

describe('add', () => {
    test('should add two positive numbers', () => {
        console.log('Hola, mundo!!');
        //const result = add(1, 3);
        // console.log({ result });

        // if (result !== 2) {
        //     throw new Error('El resultado no es dos');
        // }

        // ! 1. Arrage
        const a = 1;
        const b = 2;

        // ! 2. Act
        const result = add(a, b);

        // ! 3. Assert
        // expect(result).toBe(4);
        expect(result).toBe(a + b);

    });
    test('should add two negative numbers', () => {
        const a = -1;
        const b = -3;

        const result = add(a, b);
        expect(result).toBe(a + b);
    });
});

describe('subtract', () => {
    test('should subtract two positive numbers', () => {
        const a = 2;
        const b = 4;

        const resutl = subtract(a, b);

        expect(resutl).toBe(a - b);
    });

    test('should subtract two negative numbers', () => {
        const a = -3;
        const b = -1;

        const result = subtract(a, b);

        expect(result).toBe(a - b);
    })

});

describe('multiply', () => {
    test('should multiply two positive numbers', () => {
        const a = 5;
        const b = 2;

        const result = multiply(a, b);

        expect(result).toBe(a * b);
    });

    test('should multiply two negative numbers', () => {
        const a = -5;
        const b = -2;

        const result = multiply(a, b);

        expect(result).toBe(a * b);
    });
});
describe('divide', () => {
    test('should divide two positive numbers', () => {
        const a = 55;
        const b = 2;

        const result = divide(a, b);

        expect(result).toBe(a / b);
    });
});



// test('should add two positive numbers', () => {
//     console.log('Hola, mundo!!');
//     //const result = add(1, 3);
//     // console.log({ result });

//     // if (result !== 2) {
//     //     throw new Error('El resultado no es dos');
//     // }

//     // ! 1. Arrage
//     const a = 1;
//     const b = 2;

//     // ! 2. Act
//     const result = add(a, b);

//     // ! 3. Assert
//     // expect(result).toBe(4);
//     expect(result).toBe(a + b);




// });