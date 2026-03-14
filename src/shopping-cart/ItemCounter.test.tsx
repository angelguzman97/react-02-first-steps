import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ItemCounter } from "./ItemCounter";

describe('ItemCounter', () => {
    test('should render with default values', () => {
        const name = "Constroles";
        render(<ItemCounter name={name} />);
        expect(screen.getByText(name)).toBeDefined();
        expect(screen.getByText(name)).not.toBeNull();
    });
    test('should render with custom quantity', () => {
        const name = "Test item";
        const quantity = 10;
        render(<ItemCounter name={name} quantity={quantity} />);
        expect(screen.getByText(quantity)).toBeDefined();
    });
    test('should increase count when +1 button is pressed', () => {
        render(<ItemCounter name="Test item" quantity={1} />);
        const [buttonAdd] = screen.getAllByRole('button');
        //Disparar un evento
        fireEvent.click(buttonAdd);

        expect(screen.getByText('2')).toBeDefined();
    });

    test('should decrease count when -1 button is pressed', () => {
        const quantity = 5
        render(<ItemCounter name="Test item 2" quantity={quantity} />);
        const [, buttonSubtract] = screen.getAllByRole('button');

        fireEvent.click(buttonSubtract);
        expect(screen.getByText('4')).toBeDefined();
    });

    test('should not decrease count when -1 button is pressed and quantity', () => {
        const quantity = 1;
        render(<ItemCounter name="Test item 3" quantity={quantity} />);
        const [, buttonSubtract] = screen.getAllByRole('button');
        fireEvent.click(buttonSubtract);
        expect(screen.getByText('1')).toBeDefined();
    });

    // Prueba de estilos
    test('should change to black when count is greater than 1', () => {
        const quantity = 2;
        const name = 'Test item';
        render(<ItemCounter name={name} quantity={quantity} />);

        const itemText = screen.getByText(name);
        // console.log(itemText.style.color);
        expect(itemText.style.color).toBe('black');


    });

});