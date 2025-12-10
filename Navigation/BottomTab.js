import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Question from "../screens/Question";
import History from "../screens/History";
import AntDesign from "@expo/vector-icons/AntDesign";
import Profile from "../screens/Profile";
import Entypo from "@expo/vector-icons/Entypo";
import { TouchableOpacity } from "react-native";
import { useTheme } from "../store/Theam";
import { useNavigation } from '@react-navigation/native';
import Arrowleft from "../component/Arrowleft";
const Tab = createBottomTabNavigator();

const ButtonNavigation = () => {
const { themeColors} = useTheme()

    return (
   <Tab.Navigator
  screenOptions={{
    tabBarStyle: {
      backgroundColor: themeColors?.background, // dynamic background
      borderTopWidth: 0,
      elevation: 0, // removes Android shadow
    },
    tabBarActiveTintColor: "blue",
    tabBarInactiveTintColor: "gray",
  }}
>
      <Tab.Screen
        name="Question"
        component={Question}
        options={{
          tabBarIcon: ({ color, size, focused }) =>
            (
             <Entypo name="home" size={24} 
               color={focused ? "blue" : themeColors?.textColor}
             />
            ), 
            headerShown: true,
          headerTitle: "Quiz Time",
          headerTitleAlign: "center",
          headerTitleStyle:{
                color : `${themeColors?.textColor}`
          },
         headerStyle : {
            backgroundColor : `${themeColors?.background}`
         },
        }}
      />
      <Tab.Screen
        name="History"
        component={History}
        options={{
          tabBarIcon: ({ color, size, focused }) =>
             (
              <AntDesign name="history" size={24} color={focused ? "blue" : themeColors?.textColor} />
            ),
        headerShown: true,
          headerTitle: "Quiz History",
          headerTitleAlign: "center",
          headerTitleStyle:{
                color : `${themeColors?.textColor}`
          },
         headerStyle : {
            backgroundColor : `${themeColors?.background}`
         },
        headerLeft: () => (
         <Arrowleft/>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ color, size, focused }) =>
          (
              <AntDesign name="user" size={24} color={focused ? "blue" : themeColors?.textColor} />
            ) ,
          headerShown: true,
          headerTitle: "profile",
          headerTitleAlign: "center",
          headerTitleStyle:{
                color : `${themeColors?.textColor}`
          },
         headerStyle : {
            backgroundColor : `${themeColors?.background}`
         },
          headerRight: () => (
            <TouchableOpacity >
             {/* <Text> */}
               <Entypo name="dots-three-vertical" size={24} color={`${themeColors?.textColor}`} />,
             {/* </Text> */}
            </TouchableOpacity>
          ),
          headerRightContainerStyle: {
            marginLeft: 7,
          },
           headerLeft: () => (
             <Arrowleft/>
          ),
        }}
      />
    </Tab.Navigator>
  );
};
export default ButtonNavigation;
