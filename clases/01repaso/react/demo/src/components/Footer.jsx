export default function Footer() {
    return (
        <footer>
            <p>Footer</p>
            <button onClick={() => alert('Enviado')}>Enviar</button>
            <br /> <br />
            <button
                type="button"
                onClick={() => alert('Prueba dos')}
                onMouseOver={() => alert('Mouse over')}
                onMouseOut={() => alert('Mouse out')}

            >
                Prueba dos
            </button>
        </footer>
    )
}