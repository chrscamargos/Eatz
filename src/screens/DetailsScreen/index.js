import { Image, Pressable, Text, View } from "react-native"
import sushiProduct from "../../assets/images/sushi_product.png"
import backArrow from "../../assets/icons/back-white.png"
import { AvaliableOptions } from "../../components/AvaliableOptions"
import plus from "../../assets/icons/plus.png"
import less from "../../assets/icons/less.png"

export const DetailsScreen = ({ name, description, total }) => {
    return (
        <View>
            <View>
                <Image source={backArrow} />
                <Image source={sushiProduct} />
            </View>

            <View>
                <Text>Combo de Sushi</Text>
                <Text>A seleção perfeita para quem quer aproveitar o melhor da culinária japonesa em uma única refeição.</Text>
            </View>

            <View>
                <Text> Opções disponíveis:</Text>
                <AvaliableOptions size="Média" price={90} selected={false} onPress={() => { }} />
            </View>

            <View>
                <Image source={plus} />
                <Text>1</Text>
                <Image source={less} />
                <Pressable><Text>Adicionar ao carrinho</Text></Pressable>
            </View>
        </View>
    )
}