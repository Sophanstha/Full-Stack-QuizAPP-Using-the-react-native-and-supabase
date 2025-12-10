import { View, Text, StyleSheet } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { pushNotification } from "../hooks/Notification";
import { useTheme } from "../store/Theam";

const Timer = ({fetchQuestion}) => {
  const [timeLeft, setTimeLeft] = useState(0);
  const { scheduleNotification } = pushNotification();
  const hasTriggeredNotification = useRef(false);
  const isMounted = useRef(false);
  const { themeColors } = useTheme();

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const tomorrow = new Date();
      tomorrow.setHours(24, 0, 0, 0);
      const diff = tomorrow - now;
      setTimeLeft(diff > 0 ? diff : 0);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
      return;
    }

    if (timeLeft === 0 && !hasTriggeredNotification.current) {
      hasTriggeredNotification.current = true;
      scheduleNotification("Today's Questions", "New questions have arrived!", 10);
      fetchQuestion();
    }
  }, [timeLeft]);

  const formatTimeParts = (ms) => {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = formatTimeParts(timeLeft);

  return (
    <View 
    style={[styles.container, { backgroundColor: themeColors.background }]}>
      <Text style={[styles.title, { color: themeColors.textColor }]}>
        Next quiz available in
      </Text>

      <View style={styles.timerRow}>
        {[
          { label: "Hours", value: hours },
          { label: "Minutes", value: minutes },
          { label: "Seconds", value: seconds },
        ].map((item, i) => (
          <View key={i} style={[styles.timerBox, { backgroundColor: themeColors.cardBackground }]}>
            <Text style={[styles.timeValue, { color: themeColors.textColor }]}>
              {item.value}
            </Text>
            <Text style={[styles.timeLabel, { color: themeColors.textColor }]}>
              {item.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default Timer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 20,
  },
  timerRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  timerBox: {
    width: 80,
    height: 80,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  timeValue: {
    fontSize: 22,
    fontWeight: "bold",
  },
  timeLabel: {
    fontSize: 12,
    marginTop: 4,
    opacity: 0.8,
  },
});


