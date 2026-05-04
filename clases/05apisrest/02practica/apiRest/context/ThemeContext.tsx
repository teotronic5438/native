import { darkColors, lightColors } from "@/constants/theme";
import { createContext, useState, ReactNode, useContext } from "react";

// Definimos las opciones de temas
export type Theme = 'light' | 'dark';

// Generamos el tipo del contexto
interface ThemeContextType {
    theme: Theme;                   // theme es el tema actual
    colors: typeof lightColors;     // colors tendrá la misma estructura que lightColors
    toggleTheme: () => void;        // toggleTheme es una funcion que cambia el tema
}

// Creamos el contexto con los valores por defecto
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
// crea el “contenedor global” de información. “Creo una caja donde voy a guardar el tema”
// ¿Por qué undefined?
// porque al inicio no hay provider, Esto obliga a hacer este check después:
// if (!context) -> si no existe el contexto, lanza error


// 2. El Provider (ThemeProvider)
// Es un componente que envuelve a toda tu app (o a la parte que quieras)
// y se encarga de guardar el estado del tema y compartirlo.
export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>('light');
    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };
    const colors = theme === 'light' ? lightColors : darkColors;
    
    return (
        <ThemeContext.Provider value={{ theme, colors,toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {     // otra falla context === undefined
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}