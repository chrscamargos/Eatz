import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    screen: {
        flex: 1,                // ocupa a tela toda
        backgroundColor: colors.colorOffWhite,
    },
    containerTop: {
        height: 300,
    },
    banner: {
        width: "100%",
        height: "100%",
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    back: {
        position: "absolute",   // Na Home a seta não tem estilo próprio, quem posiciona é o pai, o searchContainer, funciona porque o fundo é cor, nessa tela é uma imagem.
        top: 70,
        left: 20,
    },
    containerBottom: {
        flex: 1,                
        padding: 20,           
        gap: 30,                
    },
    header: {
        gap: 8,
    },
    title: {
        fontFamily: fonts.bold,
        fontSize: 36,
    },
    description: {
        fontFamily: fonts.regular,
        fontSize: 13,
        opacity: 0.8,
    },
    containerOptions: {
        gap: 12,                
    },
    options: {
        fontFamily: fonts.bold,
        fontSize: 13,
    },
})