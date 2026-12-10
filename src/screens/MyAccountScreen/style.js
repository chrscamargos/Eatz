import { StyleSheet } from "react-native";
import { fonts } from "../../themes/fonts";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    containerMyAccount: {
        flex: 1,
        backgroundColor: colors.colorWhite
    },
    scroll: {
        flex: 1
    },
    header: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        height: 50,
        marginTop: 70,
        marginBottom: 24
    },
    backButton: {
        position: "absolute",
        left: 20
    },
    content: {
        paddingHorizontal: 20,
        gap: 50
    },
    containerPayment: {
        backgroundColor: colors.colorOffWhite,
        borderRadius: 20,
        width: "100%",
        height: 121
    },
    containerPaymentMethod: {
        backgroundColor: colors.colorLine,
        borderRadius: 20,
        width: "100%",
        height: 51,
        flexDirection: "row",
        gap: 10,
        alignItems: "center",
        paddingLeft: 20
    },
    containerPaymentOptions: {
        flexDirection: "row",
        gap: 10,
        alignItems: "center",
        paddingLeft: 20,
        paddingTop: 14
    },
    paymentFont: {
        fontFamily: fonts.semiBold,
        fontSize: 12
    },
    containerSettings: {
        borderTopColor: colors.colorLine,
        borderBottomColor: colors.colorLine,
        borderBottomWidth: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 20,
        paddingVertical: 20
    }
})