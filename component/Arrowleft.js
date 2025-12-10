import { View, Text ,TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import AntDesign from "@expo/vector-icons/AntDesign";
import { useTheme } from "../store/Theam";
const Arrowleft = () => {

 const navigation = useNavigation()
 const {themeColors} = useTheme()
 return (
     <TouchableOpacity
            style={{
                marginLeft:10,
                padding:5
            }}
            onPress={() => navigation.goBack()}>
            <AntDesign name="arrow-left" size={20} color= {`${themeColors?.textColor}`} />
            </TouchableOpacity>
  )
}

export default Arrowleft