import { StyleSheet , View , Text } from "react-native";
import Colors from "../../constants/colors";

function GuessLogItems({roundNumber , guess}){
   return(
     <View style={styles.listItem}>
       <Text style={styles.itemText}>#{roundNumber}</Text>
       <Text style={styles.itemText}>Opponent's Guess: {guess}</Text>
     </View>
   );
}

export default GuessLogItems;


const styles= StyleSheet.create({
   listItem:{
     borderWidth:1,
     borderColor: Colors.primary800,
     borderRadius: 40,
     padding: 12,
     marginVertical: 8,
     backgroundColor: Colors.accent500,
     flexDirection: "row",
     justifyContent: "space-between",
     width: '100%',
     elevation: 4, //only for the android shadow effect 
     shadowColor: 'black',    //only for the iphone shadow effect 
     shadowOffset: {width: 0, height: 0}, //only for the iphone shadow effect 
     shadowOpacity: 0.25, //only for the iphone shadow effect 
     shadowRadius: 3, //only for the iphone shadow effect 
   },
   itemText:{
     fontFamily: 'open-sans',
   }
});