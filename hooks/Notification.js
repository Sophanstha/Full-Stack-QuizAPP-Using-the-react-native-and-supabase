import * as Device from "expo-device";
import * as Notification from "expo-notifications";
import Constants from "expo-constants";
import { Platform } from "react-native";
import { useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const pushNotification = () => {
  try {
    Notification.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
    const [storedNotifications, setStoredNotifications] = useState([]);
    const [pushNotificationToken, setPushNotificationToken] = useState();
    const [notification, setNotification] = useState();
    const notificationListner = useRef();
    const responeLister = useRef();

    async function pushNotificationAsyn() {
      let token;
      if (Device.isDevice) {
        const { status: exitsingStatis } =
          await Notification.getPermissionsAsync();

        const finalstatus = exitsingStatis;
        if (exitsingStatis !== "granted") {
          const { status } = await Notification.requestPermissionsAsync();
          finalstatus = status;
        }
        if (finalstatus !== "granted") {
          alert("failed to get push token");
        }
        token = await Notification.getExpoPushTokenAsync({
          projectId: Constants?.expoConfig?.extra?.eas?.projectId,
        });
        if (Platform.OS === "android") {
          Notification.setNotificationChannelAsync("default", {
            name: "default",
            importance: Notification.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: "blue",
          });
        }
        console.log("token  : ", token);
        return token;
      } else {
        console.log("Errror : Please use real Device ");
      }
    }

    // sheduleNotification
  async function scheduleNotification (title, body, delayInSeconds = 10){
      try {
        
        await Notification.scheduleNotificationAsync({
          content: {
            title,
            body,
          },
          trigger: { second: delayInSeconds },
        });
      } catch (error) {
        console.log("error : ", error);
      }
    };

    // save the notification to AsynStorage
    const saveNotificationToCache = async (newNotification) => {
      try {
        const existing = await AsyncStorage.getItem("notifications");
        const parsed = existing ? JSON.parse(existing) : [];
        const updated = [newNotification, ...parsed];
        await AsyncStorage.setItem("notifications", JSON.stringify(updated));
        setStoredNotifications(updated);
      } catch (error) {
        console.log("Error saving notification:", error);
      }
    };

    //  load notficatio to cahce
    const loadCachedNotifications = async () => {
      const cached = await AsyncStorage.getItem("notifications");
      if (cached) {
        setStoredNotifications(JSON.parse(cached));
      }
    };

    useEffect(() => {
      pushNotificationAsyn().then((token) => {
        setPushNotificationToken(token);
      });

      loadCachedNotifications();

      notificationListner.current =
        Notification.addNotificationReceivedListener((notification) => {
          setNotification(notification);
          saveNotificationToCache({
            id: Date.now().toString(),
            title: notification.request.content.title,
            body: notification.request.content.body,
            data: notification.request.content.data,
            receivedAt: new Date().toISOString(),
          });
        });

      responeLister.current =
        Notification.addNotificationResponseReceivedListener((response) => {
          console.log(response);
        });

      return () => {
        if (notificationListner.current) {
          notificationListner.current.remove();
        }
        if (responeLister.current) {
          responeLister.current.remove();
        }
      };
    }, []);

    return {
      scheduleNotification,
      pushNotificationToken,
      notification,
      storedNotifications,
      loadCachedNotifications,
    };
  } catch (error) {
    console.log("error : ", error);
  }
};
