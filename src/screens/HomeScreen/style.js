import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    containerHomeScreen: {
        backgroundColor: colors.colorTomato,
        flex: 1,
    },
    header: {
        alignItems: 'center',
        paddingTop: 116,
        paddingBottom: 60,
    },
    textWelcome: {
        color: colors.colorOffWhite,
        fontFamily: fonts.bold,
        fontSize: 24,
        textAlign: "center"
    },
    loginContainer: {
        flex: 1,
        backgroundColor: colors.colorWhite,
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        paddingTop: 50,
        paddingHorizontal: 20,
    },
    gapInput: {
        paddingTop: 20,
        gap: 8
    },
    textTitle: {
        color: colors.colorGraphite,
        fontSize: 24,
        fontFamily: fonts.bold,
    },
    textLabel: {
        color: colors.colorGraphite,
        fontSize: 16,
        fontFamily: fonts.bold,
    },
    input: {
        backgroundColor: colors.colorMist,
        color: colors.colorDustyBlue,
        width: 350,
        height: 50,
        fontSize: 12,
        borderRadius: 15,
        paddingLeft: 11,
        fontFamily: fonts.bold
    },
    inputArea: {
        gap: 16,
        marginTop: 36,
    },
    or: {
        flexDirection: "row",
        alignItems: "center",
        gap: 21,
    },
    orText: {
        color: colors.colorDustyBlue,
        fontSize: 16,
        fontFamily: fonts.semiBold,
    },
    noAccount: {
        color: colors.colorTomato,
        textAlign: "center",
        fontFamily: fonts.bold,
        fontSize: 12,
    }

})