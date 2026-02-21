import AnimatedButton from "@/components/AnimatedButton";
import { useAuth } from "@/context/AuthContext";
import { registerValidationSchema } from "@/utils/validations";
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
import { registerStyles as styles } from "./registerStyles";

export default function RegisterScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  const { signUp } = useAuth();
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

  const handleRegister = async () => {
    try {
      setErrors({});
      await registerValidationSchema.validate({ username, password }, { abortEarly: false });
      
      setLoading(true);
      await signUp(username.trim(), password);
      Alert.alert(
        "Success!",
        `Account created successfully for ${username}. You can now login.`,
        [
          {
            text: "OK",
            onPress: () => router.push("/auth/login"),
          },
        ],
      );
    } catch (error: any) {
      if (error.inner) {
        const validationErrors: { [key: string]: string } = {};
        error.inner.forEach((err: any) => {
          validationErrors[err.path] = err.message;
        });
        setErrors(validationErrors);
        triggerShake();
      } else {
        Alert.alert("Registration Failed", error.message);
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
              <Text style={styles.title}>Guess the Number</Text>
              <Text style={styles.subtitle}>Create your account</Text>
            </View>

            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>Username</Text>
                <TextInput
                  style={[styles.input, errors.username ? styles.inputError : null]}
                  placeholder="Enter username (min 3 chars)"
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
                    placeholder="Enter password (min 6 chars)"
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
                title={loading ? "Creating Account..." : "Register"}
                onPress={handleRegister}
                disabled={loading}
                style={styles.button}
              />

              <TouchableOpacity
                onPress={() => router.push("/auth/login")}
                style={styles.linkContainer}
              >
                <Text style={styles.linkText}>
                  Already have an account?{" "}
                  <Text style={styles.link}>Login</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
