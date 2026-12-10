import { Image, Pressable, ScrollView, Text, View } from "react-native"
import { styles } from "./style"
import { Navbar } from "../../components/Navbar"
import backArrow from "../../assets/icons/back-red.png"
import creditCardIcon from "../../assets/icons/credit_card.png"
import visaCard from "../../assets/icons/visa_card.png"
import chatIcon from "../../assets/icons/chat.png"
import bellIcon from "../../assets/icons/bell.png"
import settingsIcon from "../../assets/icons/settings.png"
import { useNavigation } from "@react-navigation/native"

export const MyAccount = () => {
    const navigation = useNavigation()

    return (
        <View style={styles.containerMyAccount}>
            <ScrollView
                style={styles.scroll}
                contentContainerStyle={{ paddingBottom: 92 }}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <Pressable style={styles.backButton} onPress={() => navigation.navigate("home")}>
                        <Image source={backArrow} />
                    </Pressable>
                </View>

                <View style={styles.content}>
                    <View style={styles.containerPayment}>
                        <View style={styles.containerPaymentMethod}>
                            <Image source={creditCardIcon} />
                            <Text style={styles.paymentFont}>Métodos de Pagamento</Text>
                        </View>

                        <View style={styles.containerPaymentOptions}>
                            <Image source={visaCard} />
                            <Text style={[styles.paymentFont, { opacity: 0.8 }]}>Crédito - Final 9006</Text>
                        </View>
                    </View>

                    <View>
                        <View style={[styles.containerSettings, { borderTopWidth: 1 }]}>
                            <Image source={chatIcon} />
                            <Text>Conversas</Text>
                        </View>
                        <View style={styles.containerSettings}>
                            <Image source={bellIcon} />
                            <Text>Notificações</Text>
                        </View>
                        <View style={styles.containerSettings}>
                            <Image source={settingsIcon} />
                            <Text>Ajustes</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <Navbar />
        </View>
    )
}