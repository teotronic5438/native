import { Stack } from "expo-router";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { StatusBar } from "expo-status-bar";

// Aca le estamos dando el tema a la aplicacion
function RootLayoutNav(){
  const {theme} = useTheme();

  return (
    <>
      <Stack screenOptions={{headerShown: false}}>
        <Stack.Screen name="index" />
      </Stack>
      <StatusBar
        style={theme === 'light' ? 'dark' : 'light'}
      />
    </>
  );
}

//  
export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootLayoutNav />
    </ThemeProvider>
  );
}
