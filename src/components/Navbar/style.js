import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    containerNavbar: {
        position: "absolute",
        bottom: 40,
        alignSelf: "center",
        backgroundColor: colors.colorTomato,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 55,
        height: 42,
        width: 350,
        borderRadius: 25
    }
})