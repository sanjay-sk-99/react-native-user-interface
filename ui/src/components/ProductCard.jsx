import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import { useState } from "react";
import { s, vs, ms } from "react-native-size-matters";
import { AntDesign, FontAwesome } from "@expo/vector-icons";

const ProductCard = ({ title, originalPrice, offerPrice, imagePath }) => {
  const [isLike, setIsLike] = useState(false);

  return (
    <View style={styles.cardContainer}>
      <View style={styles.offerHeader}>
        <View style={styles.offerPercent}>
          <Text
            style={{
              fontSize: ms(10),
              fontWeight: "semibold",
              color: "#000000BF",
            }}
          >
            50% OFF
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.heartIcon,
            { borderColor: isLike ? "red" : "#CFCFCF" },
          ]}
          onPress={() => setIsLike(!isLike)}
        >
          <AntDesign
            name="heart"
            size={10}
            color={isLike ? "red" : "#CFCFCF"}
          />
        </TouchableOpacity>
      </View>
      <View>
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <Image
            source={imagePath}
            style={{ width: s(175), height: vs(118), resizeMode: "contain" }}
          />
        </View>
        <Text
          style={{ fontSize: ms(14), color: "#000000BF", marginStart: s(19) }}
        >
          {title}
        </Text>

        <View style={styles.priceContainer}>
          <Text style={{ fontSize: ms(12), fontWeight: "bold" }}>
            <FontAwesome name="rupee" size={15} color="#000000" />
            {offerPrice}
          </Text>
          <Text
            style={{
              textDecorationLine: "line-through",
              color: "#AFAFAF",
              fontSize: ms(12),
              fontWeight: "bold",
            }}
          >
            <FontAwesome name="rupee" size={12} color="black" />
            {originalPrice}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  cardContainer: {
    height: vs(200),
    width: s(150),
    backgroundColor: "#F8F8F8",
    borderRadius: ms(15),
  },
  offerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: s(14),
    paddingTop: vs(4),
  },
  offerPercent: {
    height: vs(23),
    width: s(55),
    backgroundColor: "#FFFFFF",
    borderRadius: ms(10),
    justifyContent: "center",
    alignItems: "center",
  },
  heartIcon: {
    width: s(22),
    height: s(22),
    borderRadius: s(11),
    borderWidth: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: s(15),
    marginTop: vs(8),
  },
});
