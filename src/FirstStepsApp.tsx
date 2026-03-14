import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
    productName: string;
    quantity: number;
}

const itemsInCart: ItemInCart[] = [
    { productName: 'Nintendo Switch 2', quantity: 2 },
    { productName: 'PlayStation 5', quantity: 1 },
    { productName: 'XBox One X', quantity: 3 },
]

export function FirstStepsApp() {
    return (
        <>
            {/* <h1>Hola, mundo!!</h1>
            <p>Esto es un párrafo</p>
            <button>Click me</button>

            <div>
                <h2>Hola dentro de un div</h2>
            </div> */}
            <h1>Carrito de compra</h1>
            {
                itemsInCart.map(({ productName, quantity }) => (
                    <ItemCounter key={productName} name={productName} quantity={quantity} />
                ))
            }
            {/* <ItemCounter name="" quantity={2} />
            <ItemCounter name="" quantity={1} />
            <ItemCounter name="" quantity={1} /> */}
        </>
    );
}

