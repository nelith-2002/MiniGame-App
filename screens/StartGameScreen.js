import { TextInput, View , StyleSheet , Alert , Dimensions , useWindowDimensions , KeyboardAvoidingView , ScrollView} from "react-native";
import PrimaryButton from "../components/ui/PrimaryButton";
import { useState } from "react";
import Colors from "../constants/colors";
import Title from "../components/ui/Title";
import Card from "../components/ui/Card";
import InstructionText from "../components/ui/InstructionText";

function StartGameScreen({onPickNumber}) {
    const [enteredNumber,setEnteredNumber] =useState('');

    const {width , height} = useWindowDimensions();

    function numberInputHandler(enteredText) {
         setEnteredNumber(enteredText);
    }

    function resetInputHandler(){
        setEnteredNumber(' ');
    }

    function confirmInputHandler(){
        const chosenNumber= parseInt(enteredNumber);

        if(isNaN(chosenNumber) || chosenNumber <=0 || chosenNumber >99){
          //show alert...
          Alert.alert(
            'Invalid Input!', //title of the alert message 
            'Number has to be a number between 1 and 99.', //alert shown message 
            [{text:'Okay' , style:"destructive" , onPress: resetInputHandler}] //the handle funtion when user close the alert message 
          );
          return;
        }

        onPickNumber(chosenNumber);
        
    }

    const marginTopDistance = height < 450 ? 50 : 100;

  return (
    <ScrollView style={styles.screen}>
        <KeyboardAvoidingView style={styles.screen} behavior="position">
            <View style={[styles.rootContainer , {marginTop: marginTopDistance}]}> 
                <Title>Guess My Number: </Title>
            <Card>
            <InstructionText>Enter a Number: </InstructionText>
            <TextInput 
            style={styles.numberInput} 
            maxLength={2} 
            keyboardType="number-pad" 
            autoCapitalize="none" 
            autoCorrect={false} 
            value={enteredNumber}
            onChangeText={numberInputHandler}
            />
            <View style={styles.buttonsContainer}>
                <View style={styles.buttonContainer}>
                <PrimaryButton onPress={resetInputHandler}>Reset</PrimaryButton>
                </View>
                <View style={styles.buttonContainer}>
                    <PrimaryButton onPress={confirmInputHandler}>Confirm</PrimaryButton>
                </View>
            </View>
            </Card>
            </View>
        </KeyboardAvoidingView>
    </ScrollView>
  );
}

export default StartGameScreen;

const deviceHeight = Dimensions.get("window").height;

const styles=StyleSheet.create({
   screen:{
     flex: 1,
   },
   rootContainer:{
    flex: 1,
    // marginTop: deviceHeight < 380 ? 30: 100,
    alignItems: "center"
   },
   numberInput:{
     height: 60,
     width:50,
     fontSize: 32,
     borderBottomColor: Colors.accent500,
     color: Colors.accent500,
     borderBottomWidth: 2,
     marginVertical: 8,
     fontWeight: "bold",
     textAlign:"center"
   },
   buttonsContainer:{
    flexDirection:'row',
   },
   buttonContainer:{
      flex:1,
   }
})
