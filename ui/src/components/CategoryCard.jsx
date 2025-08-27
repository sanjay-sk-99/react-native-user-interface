import { StyleSheet, TouchableOpacity } from "react-native";
import { s, vs, ms } from "react-native-size-matters";

const CategoryCard = ({ icon: Icon,isActive,onPress }) => {

  return (
    <TouchableOpacity
      style={[
        styles.cardContainer,
        { backgroundColor: isActive ? "#F17547" : "#F2F2F2" },
      ]}
      onPress={onPress}
    >
      <Icon color={isActive ? "#fff" : "#00000066"} />
    </TouchableOpacity>
  );
};

export default CategoryCard;

const styles = StyleSheet.create({
  cardContainer: {
    height: vs(62),
    width: s(64),
    backgroundColor: "#D8D3D380",
    borderColor:'#D8D3D380',
    borderWidth:1.5,
    borderRadius: ms(10),
    justifyContent: "center",
    alignItems: "center",
    marginRight: s(20),
  },
});
