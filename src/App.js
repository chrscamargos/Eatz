import { View } from "react-native";
import { StartScreen } from "./screens/StartScreen";
import {
  useFonts,
  Outfit_300Light,
  Outfit_400Regular,
  Outfit_600SemiBold,
  Outfit_700Bold,
} from '@expo-google-fonts/outfit';
import { HomeScreen } from "./screens/HomeScreen";

export default function App() {
  const [fontsLoaded] = useFonts({
    Outfit_300Light,
    Outfit_400Regular,
    Outfit_600SemiBold,
    Outfit_700Bold,
  }); 

  if (!fontsLoaded) return null;
  
  return (
    <View style={{ flex: 1 }}>
      {/* <StartScreen /> */}
      <HomeScreen/>
    </View>
  );
}

