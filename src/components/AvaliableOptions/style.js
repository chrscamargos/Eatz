import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"
import { fonts } from "../../themes/fonts"

export const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.colorWhite,
        borderRadius: 15,
        paddingVertical: 8,
        paddingHorizontal: 16,
        width: 350,
        height: 50

    },
    name: {
        fontFamily: fonts.light,
        color: colors.colorGraphite
    },
    price: {
        fontFamily: fonts.semiBold,
        fontSize: 12,
        opacity: 80
    },
    image: {
        width: 54,
        height: 35,
        borderRadius: 20,
    },
    icon: {
        width: 24,
        height: 24,
    },
    portion: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: "auto",
        gap: 21
    },
    button: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
    },
}
)