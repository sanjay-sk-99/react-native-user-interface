import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import Header from "../components/Header";
import OfferCard from "../components/OfferCard";
import CategoryCardList from "../components/CategoryCardList";
import ProductCardList from "../components/ProductCardList";

const Home = () => {
  // card list array for dyanamic rendering
  const cardlist = [
    {
      id: 1,
      bg: "#F17547",
      btnbg: "#ffffff",
      textcolor: "#F17547",
    },
    {
      id: 2,
      bg: "#1383F1",
      btnbg: "#50D63B",
      textcolor: "#FFFFFF",
    },
  ];

  return (
    <View style={styles.container}>
      <Header
        icon1={<MaterialCommunityIcons name="menu" size={24} color="black" />}
        icon2={<Feather name="search" size={24} color="black" />}
      />
      <ScrollView>
        <View style={{flex:0.350}}>
        <Text style={styles.headerText}>Hello Fola</Text>
        <Text style={styles.subHeader}>Let's start shopping</Text>
        <View>
          <FlatList
            data={cardlist}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <OfferCard
                bg={item.bg}
                btnbg={item.btnbg}
                textcolor={item.textcolor}
              />
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              gap: scale(10),
              padding: scale(23),
            }}
          />
        </View>
        </View>
        <View style={{flex:0.650,}}>
        <View style={styles.categoryHeader}>
          <Text style={styles.topCategoryText}>Top Categories</Text>
          <Text style={styles.seeAllText}>see All</Text>
        </View>
        <CategoryCardList />
        <ProductCardList />
        </View>
      </ScrollView>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    marginTop: verticalScale(50),
    flex: 1,
  },
  headerText: {
    fontSize: moderateScale(20),
    fontWeight: "semibold",
    marginStart: scale(24),
  },
  subHeader: {
    marginStart: scale(24),
    marginTop: verticalScale(9),
    fontSize: moderateScale(12),
    fontWeight: "semibold",
    color: "#00000080",
  },
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: scale(24),
  },
  topCategoryText: {
    fontSize: moderateScale(20),
    fontWeight: "semibold",
    color: "#000000",
  },
  seeAllText: {
    fontSize: moderateScale(16),
    color: "#F17547",
  },
});
