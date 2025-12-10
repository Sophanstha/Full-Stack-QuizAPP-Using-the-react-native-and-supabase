import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import React, { useContext, useState } from "react";
import ChangeMode from "../component/ChangeMode";
import { useTheme } from "../store/Theam";
import { AuthUser } from "../store/AuthContext";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
import EditDetail from "../component/EditDetail";
import ChooseAvatar from "../component/ChooseAvatar";
import { useRoute } from "@react-navigation/native";

const Profile = () => {
  const { themeColors } = useTheme();
  const { user } = useContext(AuthUser);
  const [visible, setvissible] = useState(false);
  const [showChooseAvatar, setshowChooseAvatar] = useState(false);
  const route = useRoute();
  const avatarId = route.params?.avatarid;
  const avatarImage = (() => {
    switch (avatarId) {
      case 1:
        return require("../assets/avatar/women.jpg");

      case 2:
        return require("../assets/avatar/menAvatar.webp");

      case 3:
        return require("../assets/avatar/girl.jpg");

      case 4:
        return require("../assets/avatar/boy.webp");

      default:
        return null;
    }
  })();

  return (
    <View
      style={[styles.container, { backgroundColor: themeColors?.background }]}
    >
      <View style={styles.imageWrapper}>
        <Image
          style={styles.profileImage}
          source={
            avatarId
              ? avatarImage
              : {
                  uri: "https://t3.ftcdn.net/jpg/06/19/26/46/360_F_619264680_x2PBdGLF54sFe7kTBtAvZnPyXgvaRw0Y.jpg",
                }
          }
        />
        <TouchableOpacity
          style={[
            styles.editIcon,
            { backgroundColor: themeColors === "dark" ? "#33A1FD" : "#F5F6FA" },
          ]}
          onPress={() => setshowChooseAvatar(true)}
        >
          <AntDesign name="edit" size={30} color="black" />
        </TouchableOpacity>

        <ChooseAvatar
          visible={showChooseAvatar}
          setshowChooseAvatar={setshowChooseAvatar}
        />
      </View>
      <Text style={[styles.username, { color: themeColors?.textColor }]}>
        {user?.name}
      </Text>

      <TouchableOpacity
        onPress={() => setvissible(!visible)}
        style={[styles.EditProfilbtn, { backgroundColor: themeColors?.btn }]}
      >
        <Text style={[styles.EditText]}>Edit Profile </Text>
      </TouchableOpacity>
      <ChangeMode />
      <View>
        <Text style={[styles.quixTitle, { color: themeColors?.textColor }]}>
          Quiz Preferences
        </Text>
        <View
          style={[
            styles.infoContainer,
            { backgroundColor: themeColors?.background },
          ]}
        >
          <MaterialIcons name="category" size={28} color="#6A63E8" />
          <View style={styles.textContainer}>
            <Text style={[styles.label, { color: themeColors?.secondaryText }]}>
              Category
            </Text>
            <Text style={[styles.value, { color: themeColors?.textColor }]}>
              {Array.isArray(user?.category)
                ? user.category.join(", ")
                : user?.category}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.infoContainer,
            { backgroundColor: themeColors?.background },
          ]}
        >
          <Entypo name="bar-graph" size={24} color="#6A63E8" />
          <View style={styles.textContainer}>
            <Text style={[styles.label, { color: themeColors?.secondaryText }]}>
              Difficulty
            </Text>
            <Text style={[styles.value, { color: themeColors?.textColor }]}>
              {user?.difficulty}
            </Text>
          </View>
        </View>
      </View>
      <EditDetail vissible={visible} setvissible={setvissible} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor :"black",
    // alignItems: 'center',
    paddingVertical: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60, // ✅ half of width/height for a perfect circle
    marginBottom: 10,
    alignSelf: "center",
  },
  username: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  infoContainer: {
    width: "90%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F6FA",
    padding: 12,
    borderRadius: 12,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    // justifyContent: "space-between",
    alignSelf: "center",
  },
  textContainer: {
    marginLeft: 12,
  },
  label: {
    fontSize: 14,
    color: "#6A6A6A",
    fontWeight: "600",
  },
  value: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#141C2E",
    marginTop: 2,
  },
  quixTitle: {
    fontWeight: "bold",
    fontSize: 20,
    padding: 10,
  },
  EditProfilbtn: {
    alignSelf: "center",
    // backgroundColor : "blue",
    padding: 20,
    borderRadius: 10,
    width: "90%",
  },
  EditText: {
    textAlign: "center",
    fontSize: 20,
    color: "white",
  },
  imageWrapper: {
    width: 130,
    height: 130,
    alignSelf: "center",
    marginBottom: 10,
  },

  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    // backgroundColor: "#33A1FD",
    padding: 6,
    borderRadius: 20,
    elevation: 3,
  },
});

export default Profile;
