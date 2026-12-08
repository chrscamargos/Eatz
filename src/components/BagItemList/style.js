import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    container:{
        backgroundColor: colors.colorOffWhite,
        width:350,
        height: 92,
        borderRadius: 20,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 10,
        boxShadow: "129px 98px 45px 0 rgba(0, 0, 0, 0.00), 82px 63px 41px 0 rgba(0, 0, 0, 0.01), 46px 35px 35px 0 rgba(0, 0, 0, 0.03), 21px 16px 26px 0 rgba(0, 0, 0, 0.05), 5px 4px 14px 0 rgba(0, 0, 0, 0.06);"
    },
    img:{
        width: 73,
        height: 73,
        borderRadius: 15
    },
    quantitySelector:{
        backgroundColor: colors.colorWhite,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        width: 66,
        height: 36,
        borderRadius: 12,
        marginLeft: 63
    },
    quantityNumber:{
        fontFamily: fonts.bold,
        fontSize: 12
    },
    containerText:{
        flexDirection: "column",
        gap: 4,
        marginLeft: 10
    },
    textTitle:{
        fontFamily: fonts.regular,
        fontSize: 15,
    },
    textSize:{
        fontFamily: fonts.bold,
        fontSize: 15
    },
    textPrice:{
        fontFamily: fonts.regular,
        fontSize: 12,
        opacity: 0.8
    }
})