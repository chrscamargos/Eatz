import { Image, Text, View } from "react-native"
import { styles } from "./style"

export const ProductCard = ({ image, name, price, currency }) => {
    return (
        <View style={styles.containerProductCard}>
            <Image source={image} style={styles.containerProductImage} />
            <View style={styles.paddingText}>
                <Text style={styles.textName}>{name}</Text>
                <Text style={styles.textCurrency}>{currency}: <Text style={styles.textPrice}>{price}</Text></Text>
            </View>
        </View>
    )
}