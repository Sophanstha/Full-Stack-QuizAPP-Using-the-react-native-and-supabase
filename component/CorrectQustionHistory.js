import React from "react";
import { Avatar, Card, Text } from "react-native-paper";
import { useTheme } from "../store/Theam";

const CorrectQuestionHistory = ({
  question,
  answer,
  category,
  date,
  your_answer,
}) => {
  const { themeColors } = useTheme();
  const generateRandomColor = () => {
    const colors = [
      "#1E293B",
      "#0F172A",
      "#334155",
      "#3B0764",
      "#312E81",
      "#1E3A8A",
      "#064E3B",
      "#78350F",
      "#4A044E",
      "#701A75",
      "#7F1D1D",
      "#3730A3",
      "#14532D",
      "#3F3F46",
      "#27272A",
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const convertDate = (passDate) => {
    const inputDate = new Date(passDate);
    const today = new Date();

    inputDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffInDays = (today - inputDate) / (1000 * 60 * 60 * 24);

    const actualDate = inputDate.toLocaleDateString("en-us", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });

    if (diffInDays === 0) return "today", actualDate;
    if (diffInDays === 1) return "YesterDay", actualDate;
  };

  const randomColor = generateRandomColor();
  const dateData = convertDate(date);
  return (
    <Card
      style={{
        backgroundColor: themeColors?.cardBackground,
        marginVertical: 5,
        borderRadius: 20,
      }}
    >
      <Card.Title
        title={question}
        subtitle={`Your Answer: ${your_answer}`}
        titleStyle={{
          color: themeColors?.textColor,
          fontWeight: "900",
        }}
        subtitleStyle={{
          backgroundColor: your_answer === answer ? "#A5D6A7" : "#EF9A9A",
          color: "white",
          display: "in",
          fontWeight: "700",
          padding: 5,
          borderRadius: 10,
        }}
      />
      <Card.Content
        style={{
          margin: 10,
          borderRadius: 10,
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        {category && (
          <Text
            style={{
              color: "white",
              fontWeight: "800",
              backgroundColor: randomColor,
              borderRadius: 20,
              padding: 5,
              fontSize: 10,
            }}
          >
            Category: {Array.isArray(category) ? category.join(", ") : category}
          </Text>
        )}
        <Text
          style={{
            color: themeColors?.textColor,
          }}
        >
          {dateData}
        </Text>
      </Card.Content>
    </Card>
  );
};

export default CorrectQuestionHistory;
