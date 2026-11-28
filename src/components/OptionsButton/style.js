import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    options:{
        alignSelf: "flex-start",
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderRadius: 20,
        gap: 10,
        backgroundColor: colors.colorButter,
        borderWidth: 1,
        borderColor: colors.colorGraphite,
        boxShadow: "13px 29px 9px 0 rgba(0, 0, 0, 0.00), 8px 18px 8px 0 rgba(0, 0, 0, 0.02), 5px 10px 7px 0 rgba(0, 0, 0, 0.07), 2px 5px 5px 0 rgba(0, 0, 0, 0.12), 1px 1px 3px 0 rgba(0, 0, 0, 0.14)"
    },
    optionsText:{
        fontFamily: fonts.bold,
    }
})