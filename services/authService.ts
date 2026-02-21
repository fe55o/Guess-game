import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";
import { User } from "../types";
import { hashPassword, verifyPassword } from "../utils/crypto";
import { db } from "./db";

const CURRENT_USER_KEY = "@current_user";
const SESSION_KEY = "@user_session";

export async function registerUser(
  username: string,
  password: string,
): Promise<User> {
  if (username.length < 3) {
    throw new Error("Username must be at least 3 characters");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters");
  }

  try {
    // Check if user already exists
    const result = await db.getAllAsync<{ id: string }>(
      "SELECT id FROM users WHERE username = ?",
      [username],
    );

    if (result && result.length > 0) {
      throw new Error("Username already exists");
    }

    const passwordHash = await hashPassword(password);
    const userId = Crypto.randomUUID();
    const createdAt = new Date().toISOString();

    await db.runAsync(
      `INSERT INTO users (id, username, password_hash, created_at) 
       VALUES (?, ?, ?, ?)`,
      [userId, username, passwordHash, createdAt],
    );

    const user: User = {
      id: userId,
      username: username,
      created_at: createdAt,
    };

    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    await AsyncStorage.setItem(SESSION_KEY, "true");

    return user;
  } catch (error) {
    throw error;
  }
}

export async function loginUser(
  username: string,
  password: string,
): Promise<User> {
  try {
    const result = await db.getAllAsync<{
      id: string;
      username: string;
      password_hash: string;
      created_at: string;
    }>("SELECT * FROM users WHERE username = ?", [username]);

    if (!result || result.length === 0) {
      throw new Error("Invalid username or password");
    }

    const data = result[0];
    const isValid = await verifyPassword(password, data.password_hash);
    if (!isValid) throw new Error("Invalid username or password");

    const user: User = {
      id: data.id,
      username: data.username,
      created_at: data.created_at,
    };

    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    await AsyncStorage.setItem(SESSION_KEY, "true");

    return user;
  } catch (error) {
    throw error;
  }
}

export async function logoutUser(): Promise<void> {
  await AsyncStorage.removeItem(SESSION_KEY);
  await AsyncStorage.removeItem(CURRENT_USER_KEY);
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await AsyncStorage.getItem(SESSION_KEY);
  if (!session) return null;

  const userJson = await AsyncStorage.getItem(CURRENT_USER_KEY);
  if (!userJson) return null;

  return JSON.parse(userJson);
}
