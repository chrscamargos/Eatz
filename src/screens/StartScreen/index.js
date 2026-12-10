import { useFonts } from "expo-font"
import { styles } from "./style"
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import logo from "../../assets/images/logo.png"
import line from "../../assets/images/line.png"
import { SafeAreaView } from "react-native-safe-area-context"
import { SubmitButton } from "../../components/SubmitButton"
import { useNavigation } from "@react-navigation/native"


export const StartScreen = ({}) => {
    const navigation = useNavigation()

    return (
        <View style={styles.containerHomeScreen}>
            <View style={styles.header}>
                <Image source={logo} />
                <Text style={styles.textWelcome}>comida boa, na sua porta</Text>
            </View>

            <View style={styles.loginContainer}>
                <Text style={styles.textTitle}>Bora pedir?</Text>

                <View style={styles.gapInput}>
                    <Text style={styles.textLabel}>E-mail</Text>
                    <TextInput placeholder="Digite seu email" style={styles.input}></TextInput>
                </View>

                <View style={styles.gapInput}>
                    <Text style={styles.textLabel}>Senha</Text>
                    <TextInput placeholder="Digite sua senha" style={styles.input} secureTextEntry></TextInput>
                </View>

                <View style={styles.inputArea}>
                    <SubmitButton title="Entrar" variant="primary" onPress={() => navigation.navigate("home")} />

                    <View style={styles.or}>
                        <Image source={line} />
                        <Text style={styles.orText}>ou</Text>
                        <Image source={line} />
                    </View>

                    <SubmitButton title="Continuar com o Google" variant="outline" onPress={() => navigation.navigate("home")} />
                    <Pressable>
                        <Text style={styles.noAccount}>Não tenho uma conta</Text>
                    </Pressable>
                </View>


            </View>
        </View>

    )
}