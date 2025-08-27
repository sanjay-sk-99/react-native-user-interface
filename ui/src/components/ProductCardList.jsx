import { FlatList, StyleSheet, View } from "react-native";
import ProductCard from "./ProductCard";
import {s,vs,ms}from 'react-native-size-matters'

const ProductCardList = () => {
  const cardData = [
    {
      id: 1,
      title: "Redmi Note 4",
      imagePath: require("../../assets/watch1.png"),
      offerPrice: "45,000",
      originalPrice: "55,000",
    },
    {
      id: 2,
      title: "Apple watch",
      imagePath: require("../../assets/watch1.png"),
      offerPrice: "45,000",
      originalPrice: "55,000",
    },
    {
      id: 3,
      title: "Sonata",
      imagePath: require("../../assets/watch1.png"),
      offerPrice: "45,000",
      originalPrice: "55,000",
    },
    {
      id: 4,
      title: "Titen",
      imagePath: require("../../assets/watch1.png"),
      offerPrice: "45,000",
      originalPrice: "55,000",
    },
  ];
  return (
    <View>
      <FlatList
        data={cardData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            title={item.title}
            imagePath={item.imagePath}
            offerPrice={item.offerPrice}
            originalPrice={item.originalPrice}
          />
        )}
        numColumns={2}
        columnWrapperStyle={{gap:10,paddingBottom:vs(10)}}
        contentContainerStyle={{
            marginHorizontal:s(20),
            marginVertical:vs(20)
        }}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      />
    </View>
  );
};

export default ProductCardList;

const styles = StyleSheet.create({});
