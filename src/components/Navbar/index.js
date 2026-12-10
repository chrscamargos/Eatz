import { Image, Pressable, View } from "react-native"
import { useNavigation } from "@react-navigation/native"
import { styles } from "./style"
import homeIcon from "../../assets/icons/home.png"
import profileIcon from "../../assets/icons/profile.png"
import cartIcon from "../../assets/icons/cart.png"
import searchIcon from "../../assets/icons/search.png"

export const Navbar = () => {
    const navigation = useNavigation()

    return (
        <View style={styles.containerNavbar}>
            <Pressable onPress={() => navigation.navigate("home")} hitSlop={10}>
                <Image source={homeIcon} />
            </Pressable>

            <Pressable>
                <Image source={searchIcon} />
            </Pressable>

            <Pressable onPress={() => navigation.navigate("cart")}>
                <Image source={cartIcon} />
            </Pressable>

            <Pressable onPress={() => navigation.navigate("account")}>
                <Image source={profileIcon} />
            </Pressable>
        </View>
    )
}