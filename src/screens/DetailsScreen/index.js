import { Image, Text, View } from "react-native"
import sushiProduct from "../../assets/images/sushi_product.png"
import backArrow from "../../assets/icons/back-white.png"
import { AvaliableOptions } from "../../components/AvaliableOptions"
import { AddCart } from "../../components/AddCart"
import { styles } from "./style"

export const DetailsScreen = () => {
    return (
        <View style={styles.screen}>
            <View style={styles.containerTop}>
                <Image source={sushiProduct} style={styles.banner} />
                <Image source={backArrow} style={styles.back} />
            </View>

            <View style={styles.containerBottom}>
                <View style={styles.header}>
                    <Text style={styles.title}>Combo de Sushi</Text>
                    <Text style={styles.description}>A seleção perfeita para quem quer aproveitar o melhor da culinária japonesa em uma única refeição.</Text>
                </View>

                <View style={styles.containerOptions}>
                    <Text style={styles.options}>Opções disponíveis</Text>
                    <AvaliableOptions size="Média" price={90} selected={false} />
                    <AvaliableOptions size="Grande" price={120} selected={true} />
                </View>
            </View>

            <AddCart total={90} />
        </View>
    )
}