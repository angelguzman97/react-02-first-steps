import type { CSSProperties } from "react";

export const MyAwesomeApp = () => {
    const firstName = 'Angel';
    const lastName = 'Guzmán';
    const favoriteAnime = ['Dragon Ball', 'Naruto', 'Pokémon', 'Digimon'];
    const isActive = false;
    const address = {
        zipCode: 'ABC-123',
        country: 'Veracruz'
    }

    const myStyle: CSSProperties = {
        backgroundColor: '#fafafa',
        borderRadius: 20,
        padding: 10,
        marginTop: 20
    }
    return (
        <div data-testid='div-app'>
            <h1 data-testid='first-name-title'>{firstName}</h1>
            <h3>{lastName}</h3>

            <h1>{isActive ? 'Activo' : 'No activo'}</h1>
            <p className="mi-clase-favorita">{favoriteAnime.join(', ')}</p>

            <p
                style={myStyle}
            >{JSON.stringify(address)}</p>
        </div>
    );
}

// export function MyAwesomeApp() {
//     return (
//         <>
//             <h1>Angel</h1>
//             <h3>Guzmán</h3>
//         </>
//     );
// }