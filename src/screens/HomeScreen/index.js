import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native"
import { styles } from "./style"
import buttonBack from "../../assets/icons/back-white.png"
import searchRed from "../../assets/icons/search-red.png"
import sushiImage from "../../assets/images/sushi_image.png"
import { colors } from "../../themes/colors"
import { OptionsButton } from "../../components/OptionsButton"
import { CardHighlights } from "../../components/CardHighlights"
import { ProductCard } from "../../components/ProductsCard"
import { Navbar } from "../../components/Navbar"
import { useNavigation } from "@react-navigation/native"

export const HomeScreen = () => {
    const navigation = useNavigation()

    return (
        <View style={styles.screen}>
            <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 92 }} showsVerticalScrollIndicator={false}>
                <View style={styles.searchContainer}>
                    <Pressable onPress={() => navigation.navigate("start")}>
                        <Image source={buttonBack} />
                    </Pressable>
                    <Text style={styles.searchHeader}>O que vai pedir Hoje?</Text>
                    <View style={styles.inputSection}>
                        <Image source={searchRed} />
                        <TextInput placeholder="Hambúrger, Pizza, Bolo..." placeholderTextColor={colors.colorDustyBlue} style={styles.inputField} />
                    </View>
                </View>

                <View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
                        <OptionsButton filter="Ofertas" />
                        <OptionsButton filter="Hambúrger" />
                        <OptionsButton filter="Pizza" />
                        <OptionsButton filter="Bolo" />
                        <OptionsButton filter="Bebidas" />
                    </ScrollView>

                    <CardHighlights />

                    <View style={styles.offers}>
                        <Text style={styles.textChoseForYou}>Escolhido para você</Text>
                        <View style={styles.productsCard}>
                            <ProductCard name="combo sushi" currency="R$" price="90,00" image={sushiImage} onPress={() => navigation.navigate("details")}/>
                            <ProductCard name="combo sushi" currency="R$" price="90,00" image={sushiImage} onPress={() => navigation.navigate("details")}/>
                            <ProductCard name="combo sushi" currency="R$" price="90,00" image={sushiImage} onPress={() => navigation.navigate("details")}/>
                            <ProductCard name="combo sushi" currency="R$" price="90,00" image={sushiImage} onPress={() => navigation.navigate("details")}/>
                            <ProductCard name="combo sushi" currency="R$" price="90,00" image={sushiImage} onPress={() => navigation.navigate("details")}/>
                            <ProductCard name="combo sushi" currency="R$" price="90,00" image={sushiImage} onPress={() => navigation.navigate("details")}/>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <Navbar />
        </View>
    )
}