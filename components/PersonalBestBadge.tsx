import { Trophy } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

interface PersonalBestBadgeProps {
  personalBest: number | null;
  isNewRecord?: boolean;
}

export default function PersonalBestBadge({
  personalBest,
  isNewRecord = false,
}: PersonalBestBadgeProps) {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);

  React.useEffect(() => {
    if (isNewRecord) {
      scale.value = withSequence(withSpring(1.2), withSpring(1));
      rotation.value = withSequence(
        withSpring(-10),
        withSpring(10),
        withSpring(0),
      );
    }
  }, [isNewRecord, rotation, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotate: `${rotation.value}deg` }],
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Trophy
        color={personalBest !== null ? "#F59E0B" : "#64748B"}
        size={24}
        strokeWidth={2}
      />
      <Text style={styles.label}>Personal Best</Text>
      <Text style={[styles.value, personalBest !== null && styles.valueActive]}>
        {personalBest !== null ? `${personalBest} guesses` : "No record yet"}
      </Text>
      {isNewRecord && (
        <View style={styles.newRecordBadge}>
          <Text style={styles.newRecordText}>NEW RECORD!</Text>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(30, 41, 59, 0.8)",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#334155",
  },
  label: {
    fontSize: 14,
    color: "#94A3B8",
    marginTop: 8,
    fontWeight: "600",
  },
  value: {
    fontSize: 20,
    color: "#64748B",
    marginTop: 4,
    fontWeight: "800",
  },
  valueActive: {
    color: "#F59E0B",
  },
  newRecordBadge: {
    backgroundColor: "#10B981",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  newRecordText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
});
