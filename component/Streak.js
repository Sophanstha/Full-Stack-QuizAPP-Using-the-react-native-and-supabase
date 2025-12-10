import { View, Text, StyleSheet } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { AuthUser } from '../store/AuthContext';
import { getCurrentStreak } from '../configDb/Controller';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useTheme } from '../store/Theam';
// import { useTheme } from 'react-native-paper';
const Streak = () => {
  const { user } = useContext(AuthUser);
  const [streak, setStreak] = useState(0);
  const { currentTheam,
        setCurrentTheam,
        themeColors,
        toggleTheme} = useTheme()

  const fetchStreak = async () => {
    try {
      const res = await getCurrentStreak(user?.id);
      if (res.success) setStreak(res.data);
    } catch (error) {
      console.log('error in fetching the streak ', error.message);
    }
  };
  console.log(currentTheam)

  useEffect(() => {
    if (user?.id) fetchStreak();
  }, [user]);
  

  return (
    <View style={[styles.viewContainer,{backgroundColor : themeColors?.background}]}>
      
      <View style={[styles.streakContainer ,{backgroundColor : themeColors?.background}]}>
        <AntDesign name="fire" size={30} color="#f9c712ff" />
        <Text style={[styles.title,{color : themeColors?.secondaryText}]}>Your Streak</Text>
        <Text style={[styles.subtitle,{color:themeColors?.textColor}]}>{streak}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  streakContainer: {
    backgroundColor: 'red',
    borderRadius: 25,
    padding: 25,
    width: '85%',
    alignItems: 'center',
    // shadowColor: '#000',
    // shadowOpacity: 0.1,
    // shadowRadius: 8,
    // shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    
  },
  title: {
    
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 24,
    color: '#555',
  },
});

export default Streak;
