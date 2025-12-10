import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Modal,
} from "react-native";
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";

const ChooseAvatar = ({ setshowChooseAvatar, visible }) => {
  const navigation = useNavigation();
  const [selecteAvatar, setSelectedAvatar] = useState(null);
  const avatar = [
    { id: 1, image: require("../assets/avatar/women.jpg") },
    { id: 2, image: require("../assets/avatar/menAvatar.webp") },
    { id: 4, image: require("../assets/avatar/boy.webp") },
    { id: 3, image: require("../assets/avatar/girl.jpg") },
  ];

  const handleContinue = () => {
    navigation.navigate("Profile", { avatarid: selecteAvatar });
    setshowChooseAvatar(false);
  };
  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Choose Avatar</Text>
        <View style={styles.grid}>
          {avatar.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => setSelectedAvatar(item.id)}
              style={[
                styles.avatarBox,
                selecteAvatar === item.id && styles.selected,
              ]}
            >
              <Image source={item.image} style={styles.avatar} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.button, !selecteAvatar && { opacity: 0.5 }]}
          disabled={!selecteAvatar}
          onPress={handleContinue}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 30 },
  row: { flexDirection: "row", gap: 20 },
  avatarBox: {
    width: "80%",
    flexWrap: "wrap",
    padding: 5,
    borderWidth: 3,
    borderRadius: 100,
    borderColor: "transparent",
    alignItems: "center",
  },
  selected: { borderColor: "#33A1FD" },
  avatar: { width: 110, height: 110, borderRadius: 100 },
  button: {
    backgroundColor: "#33A1FD",
    padding: 15,
    paddingHorizontal: 50,
    borderRadius: 10,
    marginTop: 40,
  },
  buttonText: { color: "#fff", fontSize: 18 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20,
  },

  avatarBox: {
    padding: 5,
    borderWidth: 3,
    borderRadius: 100,
    borderColor: "transparent",
    alignItems: "center",
  },
});

export default ChooseAvatar;
