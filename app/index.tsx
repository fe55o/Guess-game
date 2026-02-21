import { useAuth } from "@/context/AuthContext";
import { Redirect } from "expo-router";
import { Gamepad2 } from "lucide-react-native";
import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.container}>
        <Gamepad2 color="#3B82F6" size={80} strokeWidth={1.5} />
        <Text style={styles.appName}>Guess the Number</Text>
        <ActivityIndicator size="large" color="#3B82F6" style={styles.loader} />
      </View>
    );
  }

  if (user) {
    return <Redirect href="/game" />;
  }

  return <Redirect href="/auth/login" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
  },
  appName: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 16,
  },
  loader: {
    marginTop: 32,
  },
});
