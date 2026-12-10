import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { StartScreen } from "../screens/StartScreen"
import { HomeScreen } from "../screens/HomeScreen"
import { DetailsScreen } from "../screens/DetailsScreen"
import { CartScreen } from "../screens/CartScreen"
import { MyAccount } from "../screens/MyAccountScreen"

export const AppRouter = () => {
    const Stack = createNativeStackNavigator()
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="start" screenOptions={{headerShown: false}}>
                <Stack.Screen name="start" component={StartScreen} />
                <Stack.Screen name="home" component={HomeScreen} />
                <Stack.Screen name="details" component={DetailsScreen} />
                <Stack.Screen name="cart" component={CartScreen} />
                <Stack.Screen name="account" component={MyAccount} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}