import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { AuthUser } from "../store/AuthContext";
import CorrectWrongModel from "../component/CorrectWrongModel";
import {
  getQuestion,
  handleSubmitQuestion,
} from "../configDb/Controller";
import Streak from "../component/Streak";
import Loading from "../component/Loading";
import Timer from "../component/Timer";
import TodayQuestionModel from "../component/TodayQuestionModel";
import NotificationView from "../component/NotificationView";
import { useTheme } from "../store/Theam";

const Question = () => {
  const { user } = useContext(AuthUser);
  const [visible, setVisible] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [loadingVisible, setLoadingVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [correct, setCorrect] = useState(null);

  const [todayQusetionVisible , setTodayQuestionVissible] = useState(false)

  const {themeColors} = useTheme()

  // Fetch questions
  const fetchQuestion = async () => {
    try {
      setLoadingVisible(true);
      const res = await getQuestion(user?.id, user?.category, user?.difficulty);

      if (res.success) {
        setQuestions(res.data);
        setCurrentIndex(0);
        setSelectedOption(null);
      } else {
        Alert.alert("Error", res.message || "No questions available.");
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong while fetching the question.");
    } finally {
      setLoadingVisible(false);
    }
  };

  useEffect(() => {
    fetchQuestion();
  }, []);

  //Submit answer handler
//   const handleSubmit = async () => {
//     try {
//       const currentQuestion = questions[currentIndex];
//       if (!selectedOption)
//         return Alert.alert("Please select an option before submitting.");

//       const isCorrect = selectedOption === currentQuestion?.correct_answer;

//       // Submit answer to backend
//       const res = await handleSubmitQuestion(
//         user?.id,
//         currentQuestion?.id,
//         isCorrect,
//         selectedOption
//       );

//       if (!res.success) {
//         console.log("Error submitting question:", res.message);
//       }

//       setCorrect(isCorrect);
//       setVisible(true);
//       setSelectedOption(null);

//       // Move to next question after delay
//       if (currentIndex < questions.length - 1) {
      
//           setVisible(false);
//           setCurrentIndex((prev) => prev + 1);
        
//       } 
//     else {
//   // setTimeout(() => {
//     setVisible(false);
//     setQuestions([]);
//     Alert.alert(
//       "Completed!",
//       "You’ve completed all questions for today!",
//       [{ text: "OK", onPress: () => setTodayQuestionVissible(true) }]
//     );
  
// }
//     } catch (error) {
//       console.error("Error submitting answer:", error);
//       Alert.alert("Error", "Could not submit your answer.");
//     }
//   };

const handleSubmit = async () => {
  try {
    const currentQuestion = questions[currentIndex];
    if (!selectedOption)
      return Alert.alert("Please select an option before submitting.");

    const isCorrect = selectedOption === currentQuestion?.correct_answer;

    const res = await handleSubmitQuestion(
      user?.id,
      currentQuestion?.id,
      isCorrect,
      selectedOption
    );

    if (!res.success) {
      console.log("Error submitting question:", res.message);
    }

    setCorrect(isCorrect);
    setVisible(true);  
    setSelectedOption(null);

    //wait a bit before closing modal and going to next question
    if (currentIndex < questions.length - 1) {
      setTimeout(() => {
        setVisible(false);
        setCurrentIndex((prev) => prev + 1);
      }, 2000); 
    } else {
      setTimeout(() => {
        setVisible(false);
        setQuestions([]);
        Alert.alert(
          "Completed!",
          "You’ve completed all questions for today!",
          [{ text: "OK", onPress: () => setTodayQuestionVissible(true) }]
        );
      }, 1200);
    }
  } catch (error) {
    console.error("Error submitting answer:", error);
    Alert.alert("Error", "Could not submit your answer.");
  }
};
  const currentQuestion = questions[currentIndex];

  if (loadingVisible) {
    return <Loading loadingVissible={true} />;
  }
  // console.log("current : ",themeColors)
  return (
    <View style={[styles.container,{backgroundColor : themeColors?.background}]}>
    {/* streak */}
      <Streak />
 
{/* question list  */}
      {questions.length > 0 ? (
        <>
          <Text style={[styles.questionCounter,{color : themeColors?.textColor}]}>
            Question {currentIndex + 1} of {questions.length}
          </Text>

          <Text style={[styles.questionText,{color : themeColors?.textColor}]}>
            {currentQuestion?.question_text}
          </Text>

          {currentQuestion?.options?.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                selectedOption === option && styles.optionSelected,
              ]}
              onPress={() => setSelectedOption(option)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedOption === option && styles.optionTextSelected,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity onPress={handleSubmit} style={styles.submitBtn}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </>
      ) : (
        // Show countdown timer if no more questions
      
        <Timer 
        fetchQuestion={fetchQuestion}
        />      
      )}

      <CorrectWrongModel
        visible={visible}
        setVisible={setVisible}
        correct={correct}
        currentQuestion = {currentQuestion}
      />
      
      <TodayQuestionModel
      todayQusetionVisible={todayQusetionVisible}
      setTodayQuestionVissible = {setTodayQuestionVissible}        
/>
    </View>
  );
};

export default Question;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    // backgroundColor: "#fff",
  },
  questionCounter: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
    marginTop : 10,
  },
  questionText: {
    fontSize: 16,
    marginBottom: 20,
    color: "#444",
  },
  optionButton: {
    backgroundColor: "#E0E0E0",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  optionSelected: {
    backgroundColor: "#2196F3",
  },
  optionText: {
    color: "#000",
    fontSize: 15,
  },
  optionTextSelected: {
    color: "#fff",
  },
  submitBtn: {
    backgroundColor: "#ff7200",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    width: "50%",
    alignSelf: "center",
    padding: 12,
    borderRadius: 50,
  },
  submitText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
