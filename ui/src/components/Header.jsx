import { StyleSheet, TouchableOpacity, View } from "react-native";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

const Header = ({ icon1, icon2 }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconContainer}>{icon1}</TouchableOpacity>
      <TouchableOpacity style={styles.iconContainer}>{icon2}</TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: scale(21),
    marginBottom:verticalScale(20)
  },
  iconContainer: {
    height: verticalScale(35),
    width: scale(41),
    backgroundColor: "#D9D9D940",
    borderColor: "#D9D9D940",
    borderRadius: moderateScale(25),
    justifyContent: "center",
    alignItems: "center",
  },
});
