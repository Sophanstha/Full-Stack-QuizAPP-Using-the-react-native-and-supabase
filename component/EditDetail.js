import {
  View,
  Text,
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
  TextInput
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
// import { TextInput } from "react-native-paper";
import { AuthUser } from "../store/AuthContext";
import { getAllCategory, updateUserData } from "../configDb/Controller";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useTheme } from "../store/Theam";

// import { Modal } from 'react-native-paper'

const EditDetail = ({ vissible, setvissible }) => {
  const { user, setUser } = useContext(AuthUser);
  const [name, setname] = useState();
  const [Category, setCategory] = useState([]);
  const [difficulty, setDifficulty] = useState();
  const [options, setOptions] = useState([]);

  const { themeColors } = useTheme();

  const {width} = Dimensions.get("window")

  //   setting the current valuesthemeColors,
  useEffect(() => {
    if (user) {
      setname(user?.name || "");
      setDifficulty(user?.difficulty || null);
      setCategory(user?.category || []);
    }
  }, [user, vissible]);

  //   getting all the category from the server
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await getAllCategory();
        // console.log(res.categories)
        if (res.success) {
          setOptions(res.categories);
        } else {
          console.log("Failed to fetch categories");
        }
      } catch (error) {
        console.log("error while fetching the  category : ", error.message);
      }
    };
    fetchCategory();
  }, []);

  const handleToggle = (item) => {
    if (Category.includes(item)) {
      setCategory(Category.filter((i) => i != item));
    } else {
      setCategory([...Category, item]);
    }
  };

  const handleUpdate = async () => {
    try {
      if (name.length === 0 || Category.length === 0 || !difficulty) {
        Alert.alert("Missing Field", "All fields are required");
        return;
      }

      if (Category.length < 2) {
        Alert.alert("Select", "Select at least two categories");
        return;
      }

      const res = await updateUserData(user?.id, name, Category, difficulty);
      if (res.success) {
        const updateUser = {
          ...user,
          name: name,
          category: Category,
          difficulty: difficulty,
        };
        await AsyncStorage.setItem("user", JSON.stringify(updateUser));
        setUser(updateUser);
        Alert.alert("Success", "Profile updated successfully");
        setvissible(false);
      }
    } catch (error) {
      console.log("error while hadling the update : ", error.message);
    }
  };
  // close the model and reset the value
  const handleClose = () => {
    if (user) {
      setname(user.name || "");
      setCategory(user.category || []);
      setDifficulty(user.difficulty || null);
    }
    setvissible(false);
  };

  const getDifficultyIcon = (level) => {
    switch (level) {
      case "Easy":
        return <Entypo name="emoji-happy" size={32} color={themeColors?.textColor} />;
      case "Medium":
        return <Entypo name="emoji-neutral" size={32} color={themeColors?.textColor}  />;
      case "Hard":
        return <Entypo name="emoji-sad" size={32} color={themeColors?.textColor} />;
      default:
        return null;
    }
  };
  // console.log("option : ", options)

  return (
    <Modal
      visible={vissible}
      animationType="slide"
      transparent={false}
      onRequestClose={handleClose}
    >
      <ScrollView
        contentContainerStyle={styles.containCotainer}
        style={[styles.container, { backgroundColor: themeColors?.background }]}
      >
        <TouchableOpacity style={[styles.closeButton]} onPress={handleClose}>
          <AntDesign name="close" size={28} color={themeColors?.textColor} />
        </TouchableOpacity>

        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name="account-edit"
            size={60}
            color="#4169FF"
          />
        </View>

        <Text style={[styles.title, { color: themeColors?.textColor }]}>
          Edit Your Profile
        </Text>
        <Text style={[styles.subtitle, { color: themeColors?.secondaryText }]}>
          Update your preferences to get better personalized quizzes.
        </Text>

        <Text style={[styles.sectionTitle ,{color : themeColors?.textColor}]}>Your Name</Text>
        <TextInput
          value={name}
          onChangeText={setname}
          mode="outlined"
          placeholder="Enter your name"
          placeholderTextColor={themeColors?.textColor}
        //   inputStyle={{ color: themeColors?.textColor }}
          style={[
            styles.input,
            {
              borderColor: themeColors?.textColor,
            //   color: themeColors?.textColor,
            },
          ]}
        />
        {/* category section */}
        <Text style={[styles.sectionTitle ,{color :themeColors?.textColor}]}>Your Favorite Categories</Text>
        <View style={styles.categoryContainer}>
          {options?.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => handleToggle(item)}
              style={[
                styles.categoryBox,
                Category.includes(item) && styles.selectedCategory,
                {width : width / 3 - 24},
             {backgroundColor : themeColors?.background} 
            ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  {color : themeColors?.textColor},
                  Category.includes(item) && styles.categoryTextSelected,
                  
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* difficulty section */}
        <Text style={[styles.sectionTitle ,{color : themeColors?.textColor}]}>Preferred Difficulty</Text>
        <View>
            {
                ["Easy" ,"Medium" , "Hard"].map((level) =>(
                    <TouchableOpacity
                    key={level}
                    onPress={() => setDifficulty(level)}
                    style ={[styles.difficultyBox , difficulty === level && styles.selectedDifficultyBox]}
                    >
                        {getDifficultyIcon(level)}
                        <Text style ={[styles.difficultyText , {color : themeColors?.textColor} , difficulty === level && styles.selectedDifficultyText]}>
                            {level}
                            </Text>
                    
                    </TouchableOpacity>
                ))
            }
        </View>
        <TouchableOpacity
        onPress={handleUpdate}
        style = {styles.submit}
        >
            <Text>
                Save Changes
            </Text>
        </TouchableOpacity>
      </ScrollView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containCotainer: {
    padding: 24,
    paddingTop: 60,
  },
  closeButton: {
    position: "absolute",
    top: 20,
    right: 20,
    zIndex: 10,
    padding: 8,
  },
  iconContainer: {
    backgroundColor: "#1E293B",
    width: 100,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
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
    color: "#FFFFFF",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#1E293B",
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    color: "white",
    marginBottom: 32,
    borderWidth: 1,
    borderColor: "#334155",
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 32,
    justifyContent: "space-between",
  },
  categoryBox: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#1E293B",
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#334155",
  },
  selectedCategory: {
    borderColor: "#4169FF",
    backgroundColor: "#4169FF",
  },
  categoryText:{
    // color: "#94A3B8",
    fontSize: 16,
    fontWeight: "500",
  },
  difficultyBox:{
    gap : 5,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#334155",
  },
    selectedDifficultyBox:{
    borderColor: "#4169FF",
    backgroundColor: "#4169FF",
    },
    submit :{
        backgroundColor : "#4169FF",
        padding : 16,
        borderRadius : 12,
        alignItems : "center",
        marginBottom : 40,

    }
});
export default EditDetail;
