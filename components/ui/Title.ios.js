import { StyleSheet ,Text , Platform} from "react-native";
import Colors from "../../constants/colors.js";


function Title({children}){
  return(
     <Text style={styles.title}>{children}</Text>

  );
}

export default Title;

const styles=StyleSheet.create({
    title:{
        fontFamily: 'open-sans-bold',
        fontSize: 24,
        // fontWeight:'bold',
        padding: 10,
        color: 'white',
        textAlign: 'center',
        // borderWidth: 2,
        // borderWidth: Platform.OS === "android" ? 2 : 0,
        borderWidth: Platform.select({ios: 0 , android: 2}),
        borderColor: 'white',
        maxWidth: '80%' ,

    }
});