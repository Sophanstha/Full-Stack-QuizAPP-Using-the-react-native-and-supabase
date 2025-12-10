import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

export const AuthUser = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // fetching the user data and setuser c
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await AsyncStorage.getItem("user");
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (error) {
        console.log("Error fetching user:", error);
      }
    };
    fetchUser();
  }, []);
  
  // aviod the re-redering 
  
  const value = useMemo(
    () => ({
      user,
      setUser,
    }),
    [user, setUser]
  );

  return <AuthUser.Provider value={value}>{children}</AuthUser.Provider>;
};
