import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 16,
    color: "#94A3B8",
    fontWeight: "600",
  },
  username: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "800",
  },
  logoutButton: {
    padding: 12,
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    borderRadius: 12,
  },
  gameArea: {
    marginTop: 24,
  },
  gameTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 8,
  },
  hint: {
    fontSize: 16,
    color: "#94A3B8",
    textAlign: "center",
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },
  statBox: {
    backgroundColor: "rgba(30, 41, 59, 0.8)",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#334155",
    minWidth: 120,
  },
  statLabel: {
    fontSize: 14,
    color: "#94A3B8",
    fontWeight: "600",
  },
  statValue: {
    fontSize: 32,
    color: "#3B82F6",
    fontWeight: "800",
    marginTop: 4,
  },
  inputSection: {
    alignItems: "center",
  },
  guessInput: {
    backgroundColor: "#1E293B",
    borderWidth: 2,
    borderColor: "#334155",
    borderRadius: 20,
    padding: 20,
    fontSize: 32,
    color: "#FFFFFF",
    textAlign: "center",
    width: "100%",
    marginBottom: 20,
    fontWeight: "800",
  },
  submitButton: {
    width: "100%",
  },
  winSection: {
    alignItems: "center",
  },
  winText: {
    fontSize: 36,
    fontWeight: "800",
    color: "#10B981",
    marginBottom: 24,
    textAlign: "center",
  },
  playAgainButton: {
    width: "100%",
  },
  newGameLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    gap: 8,
  },
  newGameText: {
    color: "#3B82F6",
    fontSize: 16,
    fontWeight: "600",
  },
});
