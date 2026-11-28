import { Image, ScrollView } from "react-native";
import { styles } from "./style";
import cupomCard from "../../assets/images/cupom_card.png"
import hamburguerCard from "../../assets/images/hamburger_card.png"
import pizzaCard from "../../assets/images/pizza_card.png"
import sushiCard from "../../assets/images/sushi_card.png"

export const CardHighlights = ({image}) => {
    return(
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.containerCards}>
            <Image source={cupomCard} />
            <Image source={hamburguerCard} />
            <Image source={pizzaCard} />
            <Image source={sushiCard} />
        </ScrollView>
    )
}