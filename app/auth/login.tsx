import AnimatedButton from "@/components/AnimatedButton";
import { useAuth } from "@/context/AuthContext";
import { loginValidationSchema } from "@/utils/validations";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Eye, EyeOff, Gamepad2 } from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { loginStyles as styles } from "./loginStyles";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  const { signIn } = useAuth();
  const router = useRouter();

  const shakeValue = useRef(new Animated.Value(0)).current;

  const shakeStyle = {
    transform: [{ translateX: shakeValue }],
  };

  const triggerShake = () => {
    const animations = [];
    for (let i = 0; i < 5; i++) {
      animations.push(
        Animated.timing(shakeValue, {
          toValue: i % 2 === 0 ? -10 : 10,
          duration: 50,
          useNativeDriver: false,
        }),
      );
    }
    animations.push(
      Animated.timing(shakeValue, {
        toValue: 0,
        duration: 50,
        useNativeDriver: false,
      }),
    );
    Animated.sequence(animations).start();
  };

  const handleLogin = async () => {
    try {
      setErrors({});
      await loginValidationSchema.validate({ username, password }, { abortEarly: false });
      
      setLoading(true);
      await signIn(username.trim(), password);
      router.push("/game");
    } catch (error: any) {
      if (error.inner) {
        const validationErrors: { [key: string]: string } = {};
        error.inner.forEach((err: any) => {
          validationErrors[err.path] = err.message;
        });
        setErrors(validationErrors);
        triggerShake();
      } else {
        Alert.alert("Login Failed", error.message);
        triggerShake();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={["#0F172A", "#1E293B", "#334155"]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View style={[styles.content, shakeStyle]}>
            <View style={styles.header}>
              <Gamepad2 color="#3B82F6" size={64} strokeWidth={2} />
              <Text style={styles.title}>Welcome Back!</Text>
              <Text style={styles.subtitle}>Login to continue playing</Text>
            </View>

            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Username</Text>
                <TextInput
                  style={[styles.input, errors.username ? styles.inputError : null]}
                  placeholder="Enter your username"
                  placeholderTextColor="#64748B"
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                {errors.username && <Text style={styles.errorText}>{errors.username}</Text>}
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={[styles.input, styles.passwordInput, errors.password ? styles.inputError : null]}
                    placeholder="Enter your password"
                    placeholderTextColor="#64748B"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff color="#64748B" size={24} />
                    ) : (
                      <Eye color="#64748B" size={24} />
                    )}
                  </TouchableOpacity>
                </View>
                {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
              </View>

              <AnimatedButton
                title={loading ? "Logging In..." : "Login"}
                onPress={handleLogin}
                disabled={loading}
                style={styles.button}
              />

              <TouchableOpacity
                onPress={() => router.push("/auth/register")}
                style={styles.linkContainer}
              >
                <Text style={styles.linkText}>
                  Don&apos;t have an account?{" "}
                  <Text style={styles.link}>Register</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
