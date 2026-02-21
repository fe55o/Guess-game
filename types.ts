export type User = {
  id: string;
  username: string;
  created_at: string;
};

export type AuthContextType = {
  user: User | null;
  loading: boolean;
  signIn: (username: string, password: string) => Promise<void>;
  signUp: (username: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

export type FeedbackType = "higher" | "lower" | "correct" | "neutral" | null;

export type GameState = {
  targetNumber: number;
  guesses: number[];
  feedback: FeedbackType;
  gameOver: boolean;
  won: boolean;
};

export type PersonalBest = {
  id: string;
  userId: string;
  guesses: number;
  timestamp: string;
};
