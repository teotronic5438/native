import { darkColors, lightColors } from "@/constants/theme";
import { createContext, useState, ReactNode, useContext } from "react";

// Definimos las opciones de temas
export type Theme = 'light' | 'dark';

// Generamos el tipo del contexto
interface ThemeContextType {
    theme: Theme;
    colors: typeof lightColors;
    toggleTheme: () => void;
}

// Creamos el contexto con los valores por defecto
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>('light');
    // const toggleTheme = () => {
    //     setTheme(theme === 'light' ? 'dark' : 'light');
    // };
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