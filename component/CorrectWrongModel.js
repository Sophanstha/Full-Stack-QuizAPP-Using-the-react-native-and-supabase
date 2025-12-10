import { View, Text, Modal, StyleSheet, Image, TouchableOpacity } from "react-native";
import React from "react";
import { useTheme } from "../store/Theam";

const CorrectWrongModal = ({ visible, setVisible, correct ,currentQuestion }) => {
//   correct = true
 const {themeColors} = useTheme()
    
return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
    >
      <View style={[styles.centeredView,{backgroundColor : themeColors?.background}]}>
        <View style={[styles.modalView, correct ? styles.correctBorder : styles.wrongBorder,{backgroundColor : themeColors?.background}]}>
          {/* Image */}
          <Image
            source={
              correct
                ? { uri: "https://www.shutterstock.com/image-vector/green-positive-vote-round-button-600nw-2472913485.jpg" }
                : { uri: "https://img.freepik.com/free-vector/error-alert-button-symbol_24877-83749.jpg?semt=ais_hybrid&w=740&q=80" }
            }
            style={styles.image}
            resizeMode="contain"
          />

          {/* Title */}
          <Text style={[styles.title,{color : themeColors?.textColor}]}>
            {correct ? "Correct!" : "Wrong!"}
          </Text>

          {/* Description */}
          <Text style={[styles.description, {color :themeColors?.textColor}]}>
            {correct
              ? "Great job! Move to the next question"
              : "Oops Try again later or move to the next question"}
          </Text>
  
    <Text
    style={[styles.correctAns, {color : themeColors?.textColor}]}
    >
      {
        correct ? currentQuestion?.explanation : ""
      }
    </Text>

          {/* Next Button */}
           <TouchableOpacity
            style={[styles.button, correct ? styles.correctButton : styles.wrongButton]}
            onPress={() => setVisible(!visible)}
          >
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity> 
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalView: {
    width: "85%",
    minHeight: 350,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  correctBorder: {
    borderWidth: 3,
    borderColor: "#4CAF50",
  },
  wrongBorder: {
    borderWidth: 3,
    borderColor: "#F44336",
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#004D40",
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  button: {
    width: "60%",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
  },
  correctButton: {
    backgroundColor: "#4CAF50",
  },
  wrongButton: {
    backgroundColor: "#F44336",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  correctAns:{
    fontStyle :"italic",
    padding:10,

  }
});

export default CorrectWrongModal;
