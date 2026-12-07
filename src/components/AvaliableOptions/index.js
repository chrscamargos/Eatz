import { Image, Pressable, Text, View } from "react-native"
import { styles } from "./style"
import productImage from "../../assets/images/sushi_product.png"
import addIcon from "../../assets/icons/add.png"
import removeIcon from "../../assets/icons/remove.png"

export const AvaliableOptions = ({ size, price, selected, onPress }) => {
    return (
        <View style={styles.card}>
            <View style={styles.info}>
                <Text style={styles.name}>Porção {size}</Text>
                <Text style={styles.price}>
                    R$ {price.toFixed(2).replace(".", ",")}
                </Text>
            </View>

            <View style={styles.portion}>
                <Image source={productImage} style={styles.image} />

                <Pressable onPress={onPress} style={styles.button}>
                    <Image
                        source={selected ? removeIcon : addIcon}
                        style={styles.icon}
                    />
                </Pressable>
            </View>
        </View>
    )
}