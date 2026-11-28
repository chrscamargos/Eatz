import { Pressable, View , Text} from "react-native"
import { styles } from "./style"


export const OptionsButton = ({ filter }) => {
    return (
        <View>
            <Pressable style={styles.options}>
                <Text style={styles.optionsText}>{filter}</Text>
            </Pressable>
        </View>
    )
}