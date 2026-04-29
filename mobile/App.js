import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { BooksProvider } from "./src/context/BooksContext";
import { AppNavigator } from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      <BooksProvider>
        <StatusBar style="dark" />
        <AppNavigator />
      </BooksProvider>
    </SafeAreaProvider>
  );
}
