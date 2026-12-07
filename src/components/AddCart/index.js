import { View, Text, Image, Pressable } from "react-native"
import { styles } from "./style"
import plus from "../../assets/icons/plus.png"
import less from "../../assets/icons/less.png"  

export const AddCart = ({ total }) => {
    return (
        <View style={styles.container}>
            <View style={styles.counter}>
                <Pressable><Image source={less} /></Pressable>
                <Text style={styles.quantity}>1</Text>
                <Pressable><Image source={plus} /></Pressable>
            </View>

            <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Adicionar ao carrinho</Text>
                <Text style={styles.price}>
                    R$ {total.toFixed(2).replace(".", ",")}
                </Text>
            </Pressable>
        </View>
    )
}