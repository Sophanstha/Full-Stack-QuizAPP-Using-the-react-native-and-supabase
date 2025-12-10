import { createContext, useContext, useEffect, useState } from "react";
import { Styles } from "../Styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Appearance } from "react-native";

export const TheamContext = createContext()

export function ThemeProvider({children}) {

    const [currentTheam , setCurrentTheam] = useState("light")

    useEffect(()=>{
        (
            async ()=>{
                const savedTheme = await AsyncStorage.getItem("appTheme")
                if(savedTheme){
                    setCurrentTheam(savedTheme)
                }
            }
        )()
    },[])

    useEffect(()=>{
        AsyncStorage.setItem("appTheme",currentTheam)
    },[currentTheam])

    const toggleTheme = () => {
    setCurrentTheam((prev) => (prev === "light" ? "dark" : "light"));
  };

   const themeColors = currentTheam === "light" ? Styles.Light : Styles.Dark;

    const value = {
        currentTheam,
        setCurrentTheam,
        themeColors,
        toggleTheme
    }
 
    return(
        <TheamContext.Provider value={value}>
            {children}
        </TheamContext.Provider>
    )
}
export const useTheme = () => useContext(TheamContext);