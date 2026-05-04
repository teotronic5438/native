// import { Stack } from "expo-router";

// export default function RootLayout() {
//   return <Stack />;
// }

import { StatusBar } from "expo-status-bar";
import { MD3LightTheme, PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";

// Panatallas importadas (Navegador principal)
import TabNavigator from "./navigation/TabNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={MD3LightTheme}>
        <StatusBar style="dark" />
        <TabNavigator />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
