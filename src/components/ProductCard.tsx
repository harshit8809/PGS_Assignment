import { Image, StyleSheet, Text, View } from 'react-native'
import React, { memo } from 'react'
import { width } from '../constants/dimension'

const ProductCard = ({ product }: { product: any }) => {
    return (
        <View style={styles.productCard}>
            <View style={{ alignItems: "center" }}>
                <Image source={{ uri: product?.thumbnail }} style={styles.productImage} />
            </View>

            <Text>{product?.title}</Text>
        </View>
    )
}

export default memo(ProductCard)

const styles = StyleSheet.create({
    productCard: {
        // alignItems: "center",
        justifyContent: "space-between",
        margin: 10,
        padding: 10,
        borderRadius: 20,
        backgroundColor: "white",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        gap: 10,

        width: width / 2.05 - 20,
    },
    productImage: {
        width: 100,
        height: 120,
        borderRadius: 10,
    }
})