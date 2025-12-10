import { View, Text, FlatList } from "react-native";
import React from 'react'
import { pushNotification } from "../hooks/Notification";

const NotificationView = () => {
    const {storedNotifications , pushNotificationToken} = pushNotification()
  return (
   <View style={{ padding: 20, marginTop: 50 }}>
      <Text>Expo Push Token:</Text>
      <Text selectable>{expoPushToken}</Text>
      <Text style={{ marginTop: 20, fontSize: 18, fontWeight: "bold" }}>
        Cached Notifications:
      </Text>
      <FlatList
        data={storedNotifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 10,
              backgroundColor: "#eee",
              marginVertical: 5,
              borderRadius: 8,
            }}
          >
            <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
            <Text>{item.body}</Text>
            <Text style={{ fontSize: 12, color: "gray" }}>
              {new Date(item.receivedAt).toLocaleString()}
            </Text>
          </View>
        )}
      />
    </View>
  )
}

export default NotificationView