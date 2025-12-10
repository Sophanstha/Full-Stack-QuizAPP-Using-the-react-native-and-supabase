import { StatusBar } from "expo-status-bar";
import { useEffect, useState, useContext } from "react";
import { StyleSheet, View } from "react-native";
import SplashScreen from "./component/SplashScreen";
import DetailScreen from "./screens/DetailScreen";
import Question from "./screens/Question";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { PaperProvider } from "react-native-paper";
import { AuthProvider, AuthUser } from "./store/AuthContext";
import ButtonNavigation from "./Navigation/BottomTab";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { pushNotification } from "./hooks/Notification";
import { ThemeProvider } from "./store/Theam";

const StackNavigation = createNativeStackNavigator();

const RootNav = () => {
  const { user } = useContext(AuthUser);

  return (
    <StackNavigation.Navigator>
      {user ? (
        // User exists go to Question screen
        <StackNavigation.Screen
          name="Home"
          component={ButtonNavigation}
          options={{ headerShown: false }}
        />
      ) : (
        // User not exist show Student Detail screen
        <StackNavigation.Screen
          name="StudentDetail"
          component={DetailScreen}
          options={{ headerShown: false }}
        />
      )}
    </StackNavigation.Navigator>
  );
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // AsyncStorage.clear()
  return (
    <>
      {showSplash ? (
        <SplashScreen />
      ) : (
        <PaperProvider>
          {/* <ThemeProvider> */}
          <AuthProvider>
            <ThemeProvider>
              <NavigationContainer>
                <RootNav />
              </NavigationContainer>
            </ThemeProvider>
          </AuthProvider>
          {/* </ThemeProvider> */}
        </PaperProvider>
      )}
    </>
  );
}
