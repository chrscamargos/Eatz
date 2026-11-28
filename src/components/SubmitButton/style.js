import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    btnSubmit: {
        width: 350,
        height: 50,
        boxShadow: "0 4px 4px 0 rgba(0, 0, 0, 0.25)",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 15,
    },

    btnText: {
        fontFamily: fonts.semiBold,
        fontSize: 16,
        color: colors.colorOffWhite
    }
})

export const variants = {
    primary: {
        button: { backgroundColor: colors.colorTomato, borderColor: colors.colorTomato},
        text: { color: colors.colorOffWhite }
    },
    outline:{
        button: { backgroundColor: colors.colorWhite, borderColor: colors.colorDustyBlue, borderWidth: 2},
        text: {color: colors.colorGraphite}
    }
}