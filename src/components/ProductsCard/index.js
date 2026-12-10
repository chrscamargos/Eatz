import { Image, Pressable, Text, View } from "react-native"
import { styles } from "./style"

export const ProductCard = ({ image, name, price, currency, onPress }) => {
    return (
        <Pressable style={styles.containerProductCard} onPress={onPress}>
            <Image source={image} style={styles.containerProductImage} />
            <View style={styles.paddingText}>
                <Text style={styles.textName}>{name}</Text>
                <Text style={styles.textCurrency}>{currency}: <Text style={styles.textPrice}>{price}</Text></Text>
            </View>
        </Pressable>
    )
}