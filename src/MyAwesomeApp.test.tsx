import { describe, expect, test } from "vitest";
import { MyAwesomeApp } from "./MyAwesomeApp";
import { render, screen } from '@testing-library/react';

describe('MyAwesomeApp', () => {
    test('should render firstName and lastName', () => {
        // console.log(document.body);

        const { container } = render(<MyAwesomeApp />);
        //container se ocupa si es un rendering inicial que se quiera evaluar 
        // sin manipulaciones mediante eventos.

        // console.log(container.innerHTML);
        screen.debug(); // Muestra el html más estético

        const h1 = container.querySelector('h1');
        const h3 = container.querySelector('h3');
        expect(h1?.innerHTML).toContain('Angel'); // Que contenga
        expect(h3?.innerHTML).toContain('Guzmán'); // Que contenga
    });

    test('should render firstName and lastName - screen', () => {
        render(<MyAwesomeApp />)
        screen.debug(); // Muestra el html más estético
        // Se ocupa para cuando se metan eventos

        // const h1 = screen.getByRole('heading', {
        //     level: 1,
        // });

        const h1 = screen.getByTestId('first-name-title');

        // console.log(h1.innerHTML);
        expect(h1.innerHTML).toContain('Angel');

    });
    test('should match snapshot', () => {
        const { container } = render(<MyAwesomeApp />);
        expect(container).toMatchSnapshot();
    });
    test('should match snapshot', () => {
        render(<MyAwesomeApp />);
        expect(screen.getByTestId('div-app')).toMatchSnapshot();
    });

});