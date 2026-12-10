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
import { DetailsScreen } from "./screens/DetailsScreen";
import { CartScreen } from "./screens/CartScreen";
import { MyAccount } from "./screens/MyAccountScreen";
import { AppRouter } from "./routes/router";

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
      {/* <HomeScreen/> */}
      {/* <DetailsScreen/> */}
      {/* <CartScreen /> */}
      {/* <MyAccount /> */}
      <AppRouter />
    </View>
  );
}

