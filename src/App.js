import { View } from "react-native";
import { HomeScreen } from "./screens/HomeScreen";
import {
  useFonts,
  Outfit_300Light,
  Outfit_400Regular,
  Outfit_600SemiBold,
  Outfit_700Bold,
} from '@expo-google-fonts/outfit';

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
      <HomeScreen />
    </View>
  );
}

