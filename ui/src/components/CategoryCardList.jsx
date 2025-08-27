import { FlatList, View } from "react-native";
import CategoryCard from "./CategoryCard";
import { Watch, Shirt, Bag, Shoe, Glass } from "../../assets/CategoryIcons";
import { s, vs } from "react-native-size-matters";
import  { useState } from "react";

const CategoryCardList = () => {

  const [selectedItem, setSelectedItem] = useState("");

  const categoryCard = [
    { id: 1, icon: Watch },
    { id: 2, icon: Shirt },
    { id: 3, icon: Bag },
    { id: 4, icon: Shoe },
    { id: 5, icon: Glass },
  ];

  return (
    <View>
      <FlatList
        data={categoryCard}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CategoryCard
            icon={item.icon}
            onPress={() => setSelectedItem(item.id)}
            isActive={selectedItem === item.id}
          />
        )}
        horizontal
        contentContainerStyle={{
          marginVertical: vs(8),
          paddingHorizontal: s(24),
        }}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default CategoryCardList;
