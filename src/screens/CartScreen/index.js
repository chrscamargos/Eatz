import { Image, Text, View, TextInput, Pressable, ScrollView } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { styles } from "./style"
import { colors } from "../../themes/colors"
import { BagItemList } from "../../components/BagItemList"
import { OrderSummary } from "../../components/OrderSummary"
import sushiImage from "../../assets/images/sushi_product.png"
import buttonBack from "../../assets/icons/back-white.png"
import { useNavigation } from "@react-navigation/native"

export const CartScreen = () => {
    const subtotal = 190
    const delivery = 7
    const total = subtotal + delivery
    const navigation = useNavigation()

    return (
        <SafeAreaView style={styles.screen} edges={["top"]}>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
                <View style={styles.Header}>
                    <Pressable style={styles.backButton} onPress={() => navigation.navigate("home")} >
                        <Image source={buttonBack} />
                    </Pressable>
                    <Text style={styles.textHeader}>Sacola</Text>
                </View>

                <View style={styles.itemList}>
                    <BagItemList name="Sushi" size="Médio" price={90} quantity={1} img={sushiImage} />
                    <BagItemList name="Yakisoba" size="Médio" price={100} quantity={1} img={sushiImage} />
                </View>

                <View style={styles.containerCupon}>
                    <TextInput
                        placeholder="Cupom de Desconto"
                        placeholderTextColor={colors.colorDustyBlue}
                        style={styles.input}
                    />
                    <Pressable style={styles.submitCupon}>
                        <Text style={styles.submitText}>Aplicar Cupom</Text>
                    </Pressable>
                </View>

                <View style={styles.containerSummary}>
                    <OrderSummary subtotal={subtotal} delivery={delivery} total={total} />
                </View>
            </ScrollView>

            <View style={styles.containerFinish}>
                <Pressable style={styles.finishButton}>
                    <Text style={styles.finishText}>Finalizar Pedido</Text>
                    <Text style={styles.finishText}>R$ {total.toFixed(2).replace(".", ",")}</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    )
}