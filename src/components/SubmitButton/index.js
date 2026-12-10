import { Pressable, Text } from "react-native"
import { styles, variants } from "./style"

export const SubmitButton = ({title, variant = 'primary' , onPress}) => {
    return(
        <Pressable style={[styles.btnSubmit, variants[variant].button]} onPress={onPress}><Text style={[styles.btnText, variants[variant].text]}>{title}</Text></Pressable>
    )
}