/* eslint-disable @typescript-eslint/no-unused-vars */
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { FirstStepsApp } from "./FirstStepsApp";
// Esperar argumentos específicos
const mockItemCounter = vi.fn((_props: unknown) => {
    return (<div data-testid='ItemCounter'></div>);
});

vi.mock('./shopping-cart/ItemCounter', () => ({
    ItemCounter: (props: unknown) => mockItemCounter(props),
}));

/// Mock: Componente fisticio
// vi.mock(c'./shopping-cart/ItemCounter', () => ({
//     // ItemCounter: () => <div data-testid="ItemCounter" />
//     ItemCounter: (props: unknown) => (
//         <div data-testid="ItemCounter" name={props.name} quantity={props.quantity} />
//     )
// }));

describe('FirstStepApp', () => {
    // Ciclo de vida para las pruebas
    afterEach(() => {
        vi.clearAllMocks();
    });
    test('should match snapshot', () => {
        const { container } = render(<FirstStepsApp />);
        expect(container).toMatchSnapshot();
    });

    test('should render the correct number of ItemCounter component', () => {
        render(<FirstStepsApp />);

        const itemCounters = screen.getAllByTestId('ItemCounter');

        expect(itemCounters.length).toBe(3)

        // console.log(itemCounters.length);

        // screen.debug();
    });

    test('should render ItemCounter with correct props', () => {
        render(<FirstStepsApp />);
        expect(mockItemCounter).toHaveBeenCalledTimes(3);
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: 'Nintendo Switch 2',
            quantity: 2
        });
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: 'PlayStation 5',
            quantity: 1
        });
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: 'XBox One X',
            quantity: 3
        });
    })
});