import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
    container: {
    flexDirection: "row",
    gap: 15,                
    paddingVertical: 27,
    paddingHorizontal: 20,
    backgroundColor: colors.colorWhite,
    borderTopColor: colors.colorDustyBlue,
    borderTopWidth: 1,
    paddingBottom: 50
},
counter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", 
    width: 109,
    height: 43,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: colors.colorOffWhite,
},
quantity: {
    fontFamily: fonts.semiBold,
},
button: {
    flex: 1,                
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", 
    height: 43,
    width: 226,             
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: colors.colorTomato,
},
buttonText: {
    fontFamily: fonts.semiBold,
    color: colors.colorOffWhite,
    opacity: 0.8, 
    fontSize: 12          
},
price: {
    fontFamily: fonts.semiBold,
    color: colors.colorWhite,
    fontSize: 12
},
})