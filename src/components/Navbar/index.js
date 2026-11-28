import { Image, View } from "react-native";
import { styles } from "./style";
import homeIcon from "../../assets/icons/home.png"
import profileIcon from "../../assets/icons/profile.png"
import cartIcon from "../../assets/icons/cart.png"
import searchIcon from "../../assets/icons/search.png"

export const Navbar = () => {
    return (
        <View style={styles.containerNavbar}>
            <Image source={homeIcon} />
            <Image source={searchIcon} />
            <Image source={cartIcon} />
            <Image source={profileIcon} />
        </View>
    )
}