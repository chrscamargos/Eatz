import { Image, Text, TextInput, View } from "react-native"
import { styles } from "./style"
import plusIcon from "../../assets/icons/plus.png"
import lessIcon from "../../assets/icons/less.png"
import sushiImage from "../../assets/images/sushi_product.png"

export const BagItemList = ({ name, size, price, quantity, img }) => {
    return (
        <View style={styles.container}>
            <Image source={img} style={styles.img} />
            <View style={styles.containerText}>
                <Text style={styles}>{name}</Text>
                <Text style={styles.textSize}>Tamanho: {size}</Text>
                <Text style={styles.textPrice}>R$: {price.toFixed(2).replace(".", ",")}</Text>
            </View>

            <View style={styles.quantitySelector}>
                <Image source={lessIcon} />
                <Text style={styles.quantityNumber}>{quantity}</Text>
                <Image source={plusIcon} />
            </View>
        </View>
    )
}