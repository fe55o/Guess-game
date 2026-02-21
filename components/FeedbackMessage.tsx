import { FeedbackType } from "@/types";
import React, { useEffect } from "react";
import { StyleSheet, Text } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

interface FeedbackMessageProps {
  message: string;
  type: FeedbackType;
}

export default function FeedbackMessage({
  message,
  type,
}: FeedbackMessageProps) {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  useEffect(() => {
    if (message) {
      opacity.value = withTiming(1, { duration: 300 });
      scale.value = withSpring(1);
    }
  }, [message, opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const getColor = () => {
    switch (type) {
      case "correct":
        return "#10B981";
      case "higher":
        return "#EF4444";
      case "lower":
        return "#3B82F6";
      default:
        return "#94A3B8";
    }
  };

  if (!message) return null;

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Text style={[styles.text, { color: getColor() }]}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    backgroundColor: "rgba(30, 41, 59, 0.8)",
    marginVertical: 20,
  },
  text: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },
});
