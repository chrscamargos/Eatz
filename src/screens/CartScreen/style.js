import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#FFF"
    },
    scroll: {
        flex: 1
    },
    content: {
        paddingBottom: 24
    },
    Header: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        height: 50,
        marginTop: 30,
        marginBottom: 48
    },
    backButton: {
        position: "absolute",
        left: 20
    },
    textHeader: {
        fontFamily: fonts.bold,
        fontSize: 24
    },
    itemList: {
        gap: 10,
        alignItems: "center",
        marginBottom: 16
    },
    containerCupon: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 13,
        paddingHorizontal: 20
    },
    input: {
        flex: 1,
        height: 50,
        paddingLeft: 15,
        backgroundColor: colors.colorMist,
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: colors.colorStone,
        borderRadius: 15,
        color: colors.colorGraphite,
        fontFamily: fonts.bold
    },
    submitCupon: {
        width: 102,
        height: 50,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.colorTomato,
        borderRadius: 15
    },
    submitText: {
        fontFamily: fonts.bold,
        fontSize: 12,
        color: colors.colorOffWhite
    },
    containerSummary: {
        alignItems: "center",
        marginTop: 21
    },
    containerFinish: {
        height: 144,
        justifyContent: "center",
        paddingHorizontal: 20,
        backgroundColor: colors.colorOffWhite,
        paddingBottom: 40,
    },
    finishButton: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
        height: 52,
        backgroundColor: colors.colorTomato,
        borderRadius: 10
    },
    finishText: {
        fontFamily: fonts.bold,
        fontSize: 16,
        color: colors.colorOffWhite
    }
});