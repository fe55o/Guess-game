import * as Crypto from "expo-crypto";
import { db } from "./db";

export function generateRandomNumber(): number {
  return Math.floor(Math.random() * 43) + 1;
}

export function checkGuess(
  guess: number,
  target: number,
): "correct" | "higher" | "lower" {
  if (guess === target) return "correct";
  if (guess < target) return "higher";
  return "lower";
}

export async function getPersonalBest(userId: string): Promise<number | null> {
  try {
    const result = await db.getAllAsync<{ personal_best: number }>(
      "SELECT personal_best FROM game_scores WHERE user_id = ?",
      [userId],
    );

    if (result && result.length > 0) {
      return result[0].personal_best;
    }
    return null;
  } catch (error) {
    console.error("Error getting personal best:", error);
    throw error;
  }
}

export async function savePersonalBest(
  userId: string,
  guesses: number,
): Promise<{ isNewRecord: boolean; previousBest: number | null }> {
  try {
    const currentBest = await getPersonalBest(userId);

    if (currentBest === null || guesses < currentBest) {
      const scoreId = Crypto.randomUUID();
      const updatedAt = new Date().toISOString();

      // Try to insert, if user_id already exists it will fail, so we update instead
      try {
        await db.runAsync(
          `INSERT INTO game_scores (id, user_id, personal_best, updated_at)
           VALUES (?, ?, ?, ?)`,
          [scoreId, userId, guesses, updatedAt],
        );
      } catch {
        // Record exists, update it
        await db.runAsync(
          `UPDATE game_scores SET personal_best = ?, updated_at = ? WHERE user_id = ?`,
          [guesses, updatedAt, userId],
        );
      }

      return { isNewRecord: true, previousBest: currentBest };
    }

    return { isNewRecord: false, previousBest: currentBest };
  } catch (error) {
    console.error("Error saving personal best:", error);
    throw error;
  }
}
