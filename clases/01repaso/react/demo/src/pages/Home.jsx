// Page Home

import { useState } from "react"

function Home({ nombre }) {
    const [count, setCount] = useState(0);

    const incrementar = () => setCount(count + 1);
    const decrementar = () => setCount(count - 1);
    const reset = () => setCount(0);

    return (
        <div>
            <h1>Home</h1>
            <p>Hola {nombre}</p>

            {/* Ejemplo de etiquetas cerradas y javascript entre llaves para logica y estilos */}
            {1 + 1}
            {nombre}
            {nombre.toUpperCase()}

            <div>
                <h2>Contador</h2>
                <p>{count}</p>
                <button onClick={incrementar}>+</button>&nbsp;
                <button onClick={decrementar}>-</button>&nbsp;
                <button onClick={reset}>Reset</button>
            </div>

            {/* Ejemplo de estilos en linea */}
            <p style={{ color: 'red' }}>Este texto es rojo</p>
        </div>
    )
}

export default Home