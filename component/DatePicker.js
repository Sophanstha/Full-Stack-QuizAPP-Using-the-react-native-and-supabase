import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  StyleSheet,
} from "react-native";
import React from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useTheme } from "../store/Theam";


const DatePicker = ({ open, date, setopen, setdate }) => {


  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setopen(Platform.OS === "ios");
    setdate(currentDate);
  };
  const showDatePicker = () => {
    setopen(!open);
  };
//   console.log("selected Date :", date);
const {themeColors,} = useTheme() 

return ( 

    <View style={[styles.container ,{backgroundColor : themeColors?.background} ]}>
      <TouchableOpacity onPress={showDatePicker}>
        <Text style={[styles.btnText ,{color:themeColors?.textColor} ]}>select Date</Text>
      </TouchableOpacity>
      {open && (
        <DateTimePicker
          style={{ backgroundColor: themeColors?.cardBackground }}
          textColor={themeColors?.textColor}
          testID="dateTimePicker"
          value={date}
          mode="date"
          onChange={onChange}
          display="spinner"
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    backgroundColor: "#2196F3",
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 5,
    marginVertical: 10,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default DatePicker; 