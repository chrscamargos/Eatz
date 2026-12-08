import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.colorBasil,
        borderRadius: 20,
        width: 350,
        paddingHorizontal: 20,
        paddingVertical: 20,// arrumar depois,
        gap: 10,
        boxShadow: "129px 98px 45px 0 rgba(0, 0, 0, 0.00), 82px 63px 41px 0 rgba(0, 0, 0, 0.01), 46px 35px 35px 0 rgba(0, 0, 0, 0.03), 21px 16px 26px 0 rgba(0, 0, 0, 0.05), 5px 4px 14px 0 rgba(0, 0, 0, 0.06);"
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    textSubtotal: {
        fontFamily: fonts.bold,
        fontSize: 13,
        color: colors.colorOffWhite
    },
    textTotal: {
        fontFamily: fonts.semiBold,
        fontSize: 18,
        color: colors.colorOffWhite
    },
    textPrice: {
        fontFamily: fonts.regular,
        fontSize: 15,
        color: colors.colorOffWhite
    },
    textPriceTotal: {
        fontFamily: fonts.bold,
        fontSize: 24,
        color: colors.colorOffWhite
    },
    containerSubtotal: {
        gap: 2
    },
    containerTotal: {

    },
    divider: {
        height: 1,
        backgroundColor: colors.colorOffWhite,
        marginTop: 8,
        marginBottom: 10
    },
})