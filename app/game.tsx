import AnimatedButton from "@/components/AnimatedButton";
import Confetti from "@/components/Confetti";
import FeedbackMessage from "@/components/FeedbackMessage";
import PersonalBestBadge from "@/components/PersonalBestBadge";
import { useAuth } from "@/context/AuthContext";
import {
  checkGuess,
  generateRandomNumber,
  getPersonalBest,
  savePersonalBest,
} from "@/services/gameService";
import { FeedbackType } from "@/types";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { LogOut, RotateCcw } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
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
import { styles } from "./gameStyles";

export default function GameScreen() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [targetNumber, setTargetNumber] = useState(generateRandomNumber());
  const [currentGuess, setCurrentGuess] = useState("");
  const [guessCount, setGuessCount] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState<FeedbackType>("neutral");
  const [isWinner, setIsWinner] = useState(false);
  const [personalBest, setPersonalBest] = useState<number | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const shakeValue = useRef(new Animated.Value(0)).current;
  const pulseValue = useRef(new Animated.Value(1)).current;

  const shakeStyle = {
    transform: [{ translateX: shakeValue }],
  };

  const pulseStyle = {
    transform: [{ scale: pulseValue }],
  };

  useEffect(() => {
    const loadBest = async () => {
      if (!user) return;
      try {
        const best = await getPersonalBest(user.id);
        setPersonalBest(best);
      } catch (error) {
        console.error("Error loading personal best:", error);
      }
    };
    loadBest();
  }, [user]);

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

  const triggerPulse = () => {
    Animated.sequence([
      Animated.timing(pulseValue, {
        toValue: 1.1,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(pulseValue, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handleGuess = async () => {
    const guess = parseInt(currentGuess, 10);

    if (isNaN(guess) || guess < 1 || guess > 43) {
      Alert.alert("Invalid Guess", "Please enter a number between 1 and 43");
      triggerShake();
      return;
    }

    const newGuessCount = guessCount + 1;
    setGuessCount(newGuessCount);

    const result = checkGuess(guess, targetNumber);

    if (result === "correct") {
      setFeedback(`🎉 Correct! You won in ${newGuessCount} guesses!`);
      setFeedbackType("correct");
      setIsWinner(true);
      setShowConfetti(true);
      triggerPulse();

      if (user) {
        try {
          const { isNewRecord: newRecord } = await savePersonalBest(
            user.id,
            newGuessCount,
          );
          if (newRecord) {
            setIsNewRecord(true);
            setPersonalBest(newGuessCount);
            setTimeout(() => setIsNewRecord(false), 3000);
          }
        } catch (error) {
          console.error("Error saving personal best:", error);
        }
      }
    } else if (result === "higher") {
      setFeedback("⬆️ Too low! Guess higher!");
      setFeedbackType("higher");
      triggerShake();
    } else {
      setFeedback("⬇️ Too high! Guess lower!");
      setFeedbackType("lower");
      triggerShake();
    }

    setCurrentGuess("");
  };

  const handleNewGame = () => {
    setTargetNumber(generateRandomNumber());
    setCurrentGuess("");
    setGuessCount(0);
    setFeedback("");
    setFeedbackType("neutral");
    setIsWinner(false);
    setShowConfetti(false);
    setIsNewRecord(false);
  };

  const handleLogout = async () => {
    try {
      await signOut();
      router.push("/");
    } catch {
      Alert.alert("Error", "Failed to logout");
    }
  };

  return (
    <LinearGradient
      colors={["#0F172A", "#1E293B", "#334155"]}
      style={styles.container}
    >
      {showConfetti && <Confetti />}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.username}>{user?.username}!</Text>
            </View>
            <TouchableOpacity
              onPress={handleLogout}
              style={styles.logoutButton}
            >
              <LogOut color="#EF4444" size={24} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          <PersonalBestBadge
            personalBest={personalBest}
            isNewRecord={isNewRecord}
          />

          <View style={styles.gameArea}>
            <Text style={styles.gameTitle}>Guess the Number</Text>
            <Text style={styles.hint}>Between 1 and 43</Text>

            <View style={styles.statsContainer}>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>Guesses</Text>
                <Text style={styles.statValue}>{guessCount}</Text>
              </View>
            </View>

            <FeedbackMessage message={feedback} type={feedbackType} />

            {!isWinner ? (
              <Animated.View style={[styles.inputSection, shakeStyle]}>
                <TextInput
                  style={styles.guessInput}
                  placeholder="Enter your guess"
                  placeholderTextColor="#64748B"
                  value={currentGuess}
                  onChangeText={setCurrentGuess}
                  keyboardType="number-pad"
                  maxLength={2}
                  editable={!isWinner}
                />
                <AnimatedButton
                  title="Submit"
                  onPress={handleGuess}
                  disabled={isWinner}
                  style={styles.submitButton}
                />
              </Animated.View>
            ) : (
              <Animated.View style={[styles.winSection, pulseStyle]}>
                <Text style={styles.winText}>You Won! 🎉</Text>
                <AnimatedButton
                  title="Play Again"
                  onPress={handleNewGame}
                  style={styles.playAgainButton}
                />
              </Animated.View>
            )}

            {!isWinner && guessCount > 0 && (
              <TouchableOpacity
                onPress={handleNewGame}
                style={styles.newGameLink}
              >
                <RotateCcw color="#3B82F6" size={20} strokeWidth={2} />
                <Text style={styles.newGameText}>Start New Game</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
