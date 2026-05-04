import { useEffect, useState } from "react";

export default function Home() {
    const [cargando, setCargando] = useState(false);

    useEffect(() => {
        // Efecto que se ejecuta al cargar
        setTimeout(() => {
            console.log("Componente cargado")
            fetch('https://jsonplaceholder.typicode.com/todos/1')
                .then(response => response.json())
                .then(json => {
                    console.log(json)
                    setCargando(true)
                })
        }, 2000)

    }, []);

    if (!cargando) {
        return <div>Cargando...</div>
    }

    return (
        <>
            <h2>UseEffect</h2>
            <p>useEffect sirve para ejecutar código después de que React renderiza el componente.</p>
            <p>Se usa para cosas como:</p>
            <ul>
                <li>llamadas a APIs</li>
                <li>suscripciones</li>
                <li>timers</li>
                <li>manipular el DOM</li>
                <li>escuchar eventos</li>
            </ul>
            <p>Eso se llama side effects (efectos secundarios).</p>
        </>
    )
}