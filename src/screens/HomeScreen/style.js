import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.colorWhite,
    },
    searchContainer: {
        backgroundColor: colors.colorTomato,
        height: 300,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        paddingTop: 70,
        paddingLeft: 20,
        gap: 10
    },
    searchHeader: {
        fontFamily: fonts.bold,
        fontSize: 24,
        color: colors.colorOffWhite,
        paddingTop: 50,
    },
    inputSection: {
        backgroundColor: colors.colorMist,
        height: 50,
        width: 350,
        borderRadius: 15,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingHorizontal: 15,
    },
    inputField: {
        flex: 1,
        fontFamily: fonts.bold,
        fontSize: 12,
        color: colors.colorDustyBlue,
    },

    // --------------

    filters: {
        gap: 10,
        padding: 15,
    },
    offers: {
        marginLeft: 19,
    },
    textChoseForYou: {
        fontFamily: fonts.bold,
        fontSize: 18,
        marginVertical: 20
    },
    productsCard: {
        flexDirection: "row",
        gap: 19,
        flexWrap: "wrap"
    }

})