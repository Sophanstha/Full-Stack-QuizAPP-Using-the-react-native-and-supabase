import { View, Text, Modal, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { AuthUser } from '../store/AuthContext';
import { getDayQuestionandAnswer } from '../configDb/Controller';
import { useTheme } from 'react-native-paper';

const TodayQuestionModel = ({todayQusetionVisible , setTodayQuestionVissible}) => {
  const { user } = useContext(AuthUser);
  const [today, setTodayData] = useState([]);

  const fetchTodayQuestion = async () => {
    try {
      const res = await getDayQuestionandAnswer(user?.id);
      if (res.success) {
        setTodayData(res.data);
      }
    } catch (error) {
      console.log('error in today question ', error);
    }
  };

  useEffect(() => {
      fetchTodayQuestion()
  }, [todayQusetionVisible]);

  return (
    <Modal visible={todayQusetionVisible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Today's Questions</Text>
          <FlatList
            data={today}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.questionText}>{item?.questions.question_text}</Text>
                <Text style={styles.answerText}>Answer: {item?.your_answer}</Text>
                <Text
                  style={[
                    styles.resultText,
                    {
                      color: item?.is_correct ? '#2e7d32' : '#c62828',
                      backgroundColor: item?.is_correct ? '#c8e6c9' : '#ffcdd2',
                    },
                  ]}
                >
                  {item?.is_correct ? 'Correct' : 'Incorrect'}
                </Text>
              </View>
            )}
          />

          <TouchableOpacity style={styles.closeButton} onPress={()=>{
            setTodayQuestionVissible(false);
            // fetchQuestion();
          }}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default TodayQuestionModel;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // dark transparent overlay
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    maxHeight: '80%',
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    padding: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  questionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
  },
  answerText: {
    fontSize: 14,
    color: '#555',
    marginTop: 5,
  },
  resultText: {
    marginTop: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
    fontWeight: '600',
  },
  closeButton: {
    marginTop: 15,
    backgroundColor: '#4caf50',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
