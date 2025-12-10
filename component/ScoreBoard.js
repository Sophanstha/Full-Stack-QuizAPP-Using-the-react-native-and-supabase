import { View, Text, StyleSheet } from "react-native";
import React, { use, useCallback, useContext, useEffect, useEffectEvent, useState } from "react";
import { AuthUser } from "../store/AuthContext";
import { getCorrectAnswerCount, YourScore } from "../configDb/Controller";
import { useTheme } from "../store/Theam";
import { useFocusEffect } from "@react-navigation/native";
// import { useTheme } from "react-native-paper";

const ScoreBoard = () => {
  const { user } = useContext(AuthUser);
  const [score, setscore] = useState([]);
  const {themeColors} = useTheme()
  
const fetchScore = useCallback(async ()=>{
  try {
    const res = await getCorrectAnswerCount(user?.id);
    if (res.success) {
      setscore(res?.data);
    }
  } catch (error) {
    console.log("error in fetching score :", error);
    
  }
},[user?.id]);


useFocusEffect(
  useCallback(() => {
    fetchScore();
  }, [user?.id])
);


return (
    <View style={[styles.viewContainer,/*{backgroundColor : themeColors?.background}*/]}>
      <View style={[styles.streakContainer,{backgroundColor : themeColors?.background}]}>
        <Text style={[styles.title,{color : themeColors?.textColor}]}>your score </Text>
        <Text style={[styles.subtitle , {color : themeColors?.secondaryText}]}>{score}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewContainer: {
    alignItems: "center",
    justifyContent: "center",
    // backgroundColor: '#F5F7FA',
    paddingVertical: 20,
  },
  streakContainer: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    width: "85%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  title: {
    color: "orange",
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 24,
    color: "#555",
  },
});
export default ScoreBoard;
