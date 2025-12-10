import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import ScoreBoard from '../component/ScoreBoard';
import CorrectQustionHistory from '../component/CorrectQustionHistory';
import { AuthUser } from '../store/AuthContext';
import { getCorrectQuestionsByStudent } from '../configDb/Controller';
import { useTheme } from '../store/Theam';
import { useFocusEffect } from '@react-navigation/native';
import DatePicker from '../component/DatePicker';

const History = () => {
  const { user } = useContext(AuthUser);
  const [question, setQuestion] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [open, setopen] = useState(false);
  const [date, setdate] = useState(new Date());

  const { themeColors } = useTheme();

  // ✅ Function to check if date is in the future
  const isDateInFuture = (selectedDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const compareDate = new Date(selectedDate);
    compareDate.setHours(0, 0, 0, 0);
    
    return compareDate > today;
  };

  const fetchCorrectQuestion = async () => {
    try {
      // Check if date is in future before fetching
      if (isDateInFuture(date)) {
        setQuestion([]); 
        return;
      }

      const formatdate = date.toISOString().split('T')[0]; // Format date to 'YYYY-MM-DD'
      const res = await getCorrectQuestionsByStudent(user?.id, formatdate);
      if (res.success) {
        setQuestion(res?.data);
      } else {
        setQuestion([]);
      }
    } catch (error) {
      console.log('error : ', error);
      setQuestion([]);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchCorrectQuestion();
    }, [user?.id, date])
  );

  // Pull to refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await fetchCorrectQuestion();
    setRefreshing(false);
  };
  // console.log("question : ",question[4].is_correct)

  return (
    <View
      style={[styles.container, { backgroundColor: themeColors?.background }]}
    >
      <DatePicker
        open={open}
        date={date}
        setopen={setopen}
        setdate={setdate}
      />

      <ScoreBoard/>
      
      <Text
        style={{
          fontSize: 18,
          fontWeight: 'bold',
          marginVertical: 10,
          color: themeColors?.textColor,
        }}
      >
        All Questions
      </Text>

      {/* Show message if date is in future */}
      {isDateInFuture(date) ? (
        <Text style={{ color: themeColors?.textColor, textAlign: 'center', marginTop: 20 }}>
          Cannot show data for future dates. Please select today or a past date.
        </Text>
      ) : question === null || question.length === 0 ? (
        <Text style={{ color: themeColors?.textColor, textAlign: 'center', marginTop: 20 }}>
          No questions found for the selected date.
        </Text>
      ) : (
        <FlatList
          data={question}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <CorrectQustionHistory
              question={item.questions.question_text}
              answer={item.questions.correct_answer}
              your_answer={item?.your_answer}
              category={item?.questions.category}
              date={item?.date}
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 23,
    flex: 1,
  },
});

export default History;
