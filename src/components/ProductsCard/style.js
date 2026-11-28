import { StyleSheet } from "react-native";
import { fonts } from "../../themes/fonts";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    containerProductCard: {
        borderRadius: 20,
        backgroundColor: colors.colorOffWhite,
        boxShadow: "129px 98px 45px 0 rgba(0, 0, 0, 0.00), 82px 63px 41px 0 rgba(0, 0, 0, 0.01), 46px 35px 35px 0 rgba(0, 0, 0, 0.03), 21px 16px 26px 0 rgba(0, 0, 0, 0.05), 5px 4px 14px 0 rgba(0, 0, 0, 0.06)",
        width: 104,
        height: 156, 
    },
    containerProductImage: {
        width: 104,
        height: 98,
        borderRadius: 20
    },
    textName: {
        paddingTop: 7,
        fontSize: 12,
        fontFamily: fonts.bold,
    },
    textCurrency: {
        color: colors.colorGraphite,
        fontSize: 12,
        fontFamily: fonts.bold,
    },
    textPrice: {
        color: colors.colorTomato,
        fontSize: 12,
        fontFamily: fonts.bold, 
    },
    paddingText:{
        paddingLeft: 6
    }
})