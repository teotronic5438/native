// Si vamos a reutilizar bastante lo mismo en todas las pantallas
// (fondo, padding, etc), es buena idea crear un componente "wrapper" o "envoltorio".
// Esto mantiene el código limpio y consistente. Usaremos para el safe area view

interface ScreenWrapperProps {
    children: React.ReactNode;
    title?: string;
    withScroll?: boolean;
}

// Finalidad del screen wrapper -> unifica la estructura de todas las pantallas
// y evita repetir código. Por ejemplo, el safe area view, el padding, el título, etc.
// - Maneja el safeAreaView con los bordes correctos para iOS y Android
// - Centraliza el padding y el fondo
// - Opcionalmente renderiza un titulo standar

export default function ScreenWrapper({ children, title, withScroll = false }: ScreenWrapperProps) {
   
    return (
        <>
        </>
    );
}