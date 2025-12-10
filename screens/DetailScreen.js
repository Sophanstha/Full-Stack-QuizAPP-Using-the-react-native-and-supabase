// import React, { useContext, useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ScrollView,
//   Dimensions,
//   StyleSheet,
//   Alert,
// } from "react-native";
// import { Checkbox, RadioButton, TextInput } from "react-native-paper";
// import { getAllCategory, InsertStudentDetail } from "../configDb/Controller";
// import * as Device from "expo-device";
// import { AuthUser } from "../store/AuthContext";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import Entypo from '@expo/vector-icons/Entypo';
// const { width } = Dimensions.get("window");

// const DetailScreen = ({navigation}) => {
//   const [name, setName] = useState("");
//   const [category, setCategory] = useState([]);
//   const [difficulty, setDifficulty] = useState(null);
//   const [options , setOption] = useState([])
//   const chooseDif =
//   {
//     "Easy" : <AntDesign name="smile" size={24} color="black" />,
//     "Medium" : <Entypo name="emoji-happy" size={24} color="black" />,
//      "Hard" : <Entypo name="emoji-sad" size={24} color="black" />
//   };
//   const { setUser,user} = useContext(AuthUser);




// // setting the catgory
// useEffect(()=>{
//   const fetchCategory = async()=>{
//     try {
//       const data = await getAllCategory();
//       if(data.success){
//         setOption(data.categories)
//       }else {
//         console.log('====================================');
//         console.log("error is geting data");
//         console.log('====================================');
//       }
//     } catch (error) {
//       console.log('====================================');
//       console.log("error while fetching the catehory");
//       console.log('====================================');
//     }
//   }
//   fetchCategory()
// },[])

//   const handleToggle = (item) => {
//     if (category.includes(item)) {
//       setCategory(category.filter((i) => i !== item));
//     } else {
//       setCategory([...category, item]);
//     }
//   };

//   const handleSubmit = async () => {   
//     try {
//       const device_id =Device.osInternalBuildId || Device.deviceName || Device.deviceId || "123456"
   
//       if (
//         name.length == 0 ||
//         category.length == 0 ||
//         !difficulty ||
//         device_id == "" ||
//         null
//       ) {
//         Alert.alert("Missing Field", "All field are requied");
//         return;
//       }
     
//       if (category.length < 2) {
//         Alert.alert("Select : ", "Select atleast two catagory");
//         return;
//       }
//       const res = await InsertStudentDetail(
//         name,
//         device_id,
//         category,
//         difficulty
//       );
 
//       if (res.success) {
//         const userData = res.data[0]
//         // Save to AsyncStorage
//         await AsyncStorage.setItem("user", JSON.stringify(userData));
//         // Update context
//         setUser(userData);
//         navigation.navigate("Home")
//       }
//     } catch (error) {
//       console.log("error : ", error);
//       Alert.alert("error : ", "please try again");
//     }
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.title}>Student Quiz App</Text>

//       {/* Name Input */}
//       <TextInput
//         label="Enter Your Name"
//         value={name}
//         onChangeText={setName}
//         mode="outlined"
//         outlineColor="#80CBC4"
//         activeOutlineColor="#004D40"
//         style={styles.input}
//         theme={{ colors: { text: "#004D40", placeholder: "#004D40" } }}
//       />

//       {/* Categories */}
//       <Text style={styles.sectionTitle}>Select Categories (at least 2):</Text>
//       <View style={styles.categoryContainer}>
//         {options.map((item) => (
//           <TouchableOpacity
//             key={item}
//             onPress={() => handleToggle(item)}
//             style={[
//               styles.categoryBox,
//               category.includes(item) && styles.categoryBoxSelected,
//               { width: width / 2 - 25 },
//             ]}
//           >
//             <Checkbox
//               status={category.includes(item) ? "checked" : "unchecked"}
//               color="#E0F7FA"
//               uncheckedColor="#004D40"
//               onPress={() => handleToggle(item)}
//             />
//             <Text
//               style={[
//                 styles.categoryText,
//                 category.includes(item) && styles.categoryTextSelected,
//               ]}
//             >
//               {item}
//             </Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* Difficulty */}
//       <Text style={styles.sectionTitle}>Choose Difficulty:</Text>
      
//       <RadioButton.Group
//       onValueChange={setDifficulty}
//       value={difficulty}
//       >

//       {chooseDif.map((item) => (
//       <TouchableOpacity
//       key={item}
//       onPress={()=>setDifficulty(item)}
//       activeOpacity={0.8}
//       style={styles.difficultyBox}
//       >
//         <RadioButton
//         value={item}
//         color="#004D40" 
//         />
//         <Text style={styles.difficultyText}>{item}</Text>
//       </TouchableOpacity>
//       ))}
//       </RadioButton.Group>

//       {/* Next Button */}
//       <TouchableOpacity onPress={handleSubmit} style={styles.nextButton}>
//         <Text style={styles.nextButtonText}>Next</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#E0F7FA",
//     padding: 20,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "bold",
//     color: "#00695C",
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   input: {
//     marginBottom: 25,
//     backgroundColor: "#B2DFDB",
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: "600",
//     marginBottom: 10,
//     color: "#004D40",
//   },
//   categoryContainer: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   categoryBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 10,
//     backgroundColor: "#B2DFDB",
//     padding: 10,
//     borderRadius: 10,
//   },
//   categoryBoxSelected: {
//     backgroundColor: "#004D40",
//   },
//   categoryText: {
//     marginLeft: 8,
//     fontSize: 16,
//     color: "#004D40",
//   },
//   categoryTextSelected: {
//     color: "#E0F7FA",
//   },
//   difficultyBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 8,
//     backgroundColor: "#B2DFDB",
//     padding: 8,
//     borderRadius: 8,
//   },
//   difficultyText: {
//     fontSize: 16,
//     color: "#004D40",
//   },
//   nextButton: {
//     backgroundColor: "#004D40",
//     paddingVertical: 14,
//     borderRadius: 12,
//     marginTop: 30,
//     alignItems: "center",
//   },
//   nextButtonText: {
//     color: "#E0F7FA",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   infoText: {
//     marginTop: 15,
//     fontSize: 16,
//     color: "#004D40",
//     fontWeight: "500",
//   },
// });

// export default DetailScreen;


import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  StyleSheet,
  Alert,
  TextInput as RNTextInput,
} from "react-native";
import { RadioButton } from "react-native-paper";
import { getAllCategory, InsertStudentDetail } from "../configDb/Controller";
import * as Device from "expo-device";
import { AuthUser } from "../store/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useRoute } from "@react-navigation/native";

const { width } = Dimensions.get("window");

const DetailScreen = ({navigation}) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState([]);
  const [difficulty, setDifficulty] = useState(null);
  const [options , setOption] = useState([]);
  
  const { setUser, user } = useContext(AuthUser);

  // setting the category
  useEffect(() => {
    const fetchCategory = async() => {
      try {
        const data = await getAllCategory();
        if(data.success){
          setOption(data.categories)
        } else {
          console.log('====================================');
          console.log("error is getting data");
          console.log('====================================');
        }
      } catch (error) {
        console.log('====================================');
        console.log("error while fetching the category");
        console.log('====================================');
      }
    }
    fetchCategory()
  }, [])

  const handleToggle = (item) => {
    if (category.includes(item)) {
      setCategory(category.filter((i) => i !== item));
    } else {
      setCategory([...category, item]);
    }
  };

  const handleSubmit = async () => {   
    try {
      const device_id = Device.osInternalBuildId || Device.deviceName || Device.deviceId || "123456"
   
      if (
        name.length == 0 ||
        category.length == 0 ||
        !difficulty ||
        device_id == "" ||
        null
      ) {
        Alert.alert("Missing Field", "All field are required");
        return;
      }
     
      if (category.length < 2) {
        Alert.alert("Select : ", "Select atleast two category");
        return;
      }
      const res = await InsertStudentDetail(
        name,
        device_id,
        category,
        difficulty
      );
 
      if (res.success) {
        const userData = res.data[0]
        // Save to AsyncStorage
        await AsyncStorage.setItem("user", JSON.stringify(userData));
        // Update context
        setUser(userData);
        navigation.navigate("Home")
      }
    } catch (error) {
      console.log("error : ", error);
      Alert.alert("error : ", "please try again");
    }
  };

  const getDifficultyIcon = (level) => {
    switch(level) {
      case 'Easy':
        return <Entypo name="emoji-happy" size={32} color="#FFFFFF" />;
      case 'Medium':
        return <Entypo name="emoji-neutral" size={32} color="#FFFFFF" />;
      case 'Hard':
        return <Entypo name="emoji-sad" size={32} color="#FFFFFF" />;
      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
    
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons name="help-box" size={60} color="#4169FF" />
      </View>

      
      <Text style={styles.title}>Welcome to Quizly</Text>
      <Text style={styles.subtitle}>
        Let's set up your profile to personalize your daily quizzes.
      </Text>

    
      <Text style={styles.sectionTitle}>What should we call you?</Text>
      <RNTextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        placeholderTextColor="#6B7280"
        style={styles.input}
      />

      
      <Text style={styles.sectionTitle}>Choose Your Favorite Category</Text>
      <View style={styles.categoryContainer}>
        {options.map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => handleToggle(item)}
            style={[
              styles.categoryBox,
              category.includes(item) && styles.categoryBoxSelected,
              { width: width / 2 - 30 },
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                category.includes(item) && styles.categoryTextSelected,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

     
      <Text style={styles.sectionTitle}>Select Your Challenge Level</Text>
      <View style={styles.difficultyContainer}>
        {['Easy', 'Medium', 'Hard'].map((level) => (
          <TouchableOpacity
            key={level}
            onPress={() => setDifficulty(level)}
            style={[
              styles.difficultyBox,
              difficulty === level && styles.difficultyBoxSelected,
            ]}
          >
            {getDifficultyIcon(level)}
            <Text
              style={[
                styles.difficultyText,
                difficulty === level && styles.difficultyTextSelected,
              ]}
            >
              {level}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

    
      <TouchableOpacity onPress={handleSubmit} style={styles.nextButton}>
        <Text style={styles.nextButtonText}>Get Started</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  contentContainer: {
    padding: 24,
    paddingTop: 60,
  },
  iconContainer: {
    alignItems: "center",
    marginBottom: 24,
    backgroundColor: "#1E293B",
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignSelf: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: "#94A3B8",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    color: "#FFFFFF",
  },
  input: {
    backgroundColor: "#1E293B",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "#334155",
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  categoryBox: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    backgroundColor: "#1E293B",
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#334155",
  },
  categoryBoxSelected: {
    backgroundColor: "#4169FF",
    borderColor: "#4169FF",
  },
  categoryText: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "500",
  },
  categoryTextSelected: {
    color: "#FFFFFF",
  },
  difficultyContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 40,
  },
  difficultyBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 6,
    backgroundColor: "#1E293B",
    paddingVertical: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#334155",
  },
  difficultyBoxSelected: {
    backgroundColor: "#4169FF",
    borderColor: "#4169FF",
  },
  difficultyText: {
    fontSize: 16,
    color: "#FFFFFF",
    marginTop: 12,
    fontWeight: "500",
  },
  difficultyTextSelected: {
    color: "#FFFFFF",
  },
  nextButton: {
    backgroundColor: "#4169FF",
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  nextButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default DetailScreen;