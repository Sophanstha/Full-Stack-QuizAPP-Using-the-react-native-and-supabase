import { View, Text ,StyleSheet } from "react-native";
import React from "react";
import { Switch } from "react-native-paper";
import { useTheme } from "../store/Theam";

const ChangeMode = () => {
  const { currentTheam, setCurrentTheam, themeColors, toggleTheme } =useTheme();
const isDark = currentTheam === "dark";


  return (
        <View
      style={[
        styles.container,
        { backgroundColor: themeColors.background, borderColor: themeColors.textColor },
      ]}
    >
      <Text style={[styles.label, { color: themeColors.textColor }]}>
        {isDark ? "Dark Mode" : "Light Mode"}
      </Text>

      <Switch
        value={isDark}
        onValueChange={toggleTheme}
        color={themeColors.btn}
      />
    </View>
  )
};
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 15,
    margin: 20,
    borderWidth: 1.2,
    elevation: 3,
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
  },
});

export default ChangeMode;
