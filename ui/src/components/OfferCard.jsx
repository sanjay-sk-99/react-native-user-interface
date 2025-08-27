import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { s, vs, ms } from "react-native-size-matters";

const OfferCard = ({bg,btnbg,textcolor}) => {
  return (
    <View style={[styles.cardContainer,{backgroundColor:bg}]}>
      <View style={styles.subContainer}>
        <Text style={styles.mainText}>20% OFF DURING THE WEEKEND</Text>
        <TouchableOpacity style={[styles.btn,{backgroundColor:btnbg}]}>
            <Text style={[styles.btnText,{color:textcolor}]}>Get Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OfferCard;

const styles = StyleSheet.create({
  cardContainer: {
    height: vs(120),
    width: s(285),
    borderRadius: ms(15),
  },
  subContainer:{
    position:'absolute',
    top:20,
    left:19,
  },
  mainText:{
    fontSize:ms(16),
    fontWeight:'bold',
    color:"#FFFFFF",
    width:s(181)
  },
  btn:{
    marginTop:vs(13),
    height:vs(34),
    width:s(80),
    borderRadius:ms(17),
    justifyContent:'center',
    alignItems:'center'
  },
  btnText:{
     fontSize:ms(12),
     fontWeight:'bold',
  }
});
