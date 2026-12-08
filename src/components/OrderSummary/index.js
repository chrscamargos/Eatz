import { Text, View } from "react-native"
import { styles } from "./style"

export const OrderSummary = ({ subtotal, delivery, total }) => {
    return (
        <View style={styles.card}>
            <View style={styles.containerSubtotal}>
                <View style={styles.row}>
                    <Text style={styles.textSubtotal}>Subtotal:</Text>
                    <Text style={styles.textPrice}>R$: {subtotal.toFixed(2).replace(".", ",")}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.textSubtotal}>Entrega:</Text>
                    <Text style={styles.textPrice}>R$: {delivery.toFixed(2).replace(".", ",")}</Text>
                </View>
            </View>
            <View style={styles.divider}></View>
            <View style={styles.row}>
                <Text style={styles.textTotal}>Total:</Text>
                <Text style={styles.textPriceTotal}>R$: {total.toFixed(2).replace(".", ",")}</Text>
            </View>
        </View>
    )
}