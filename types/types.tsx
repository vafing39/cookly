export interface User {
  id: string;
  email: string;
  username: string;
  avatar_url?: string;
  bio?: string;
  created_at: string;
  follower_count: number;
  following_count: number;
  nb_recipes: number;
}

export type RecipeForm = {
  id: number;
  user_id: string;
  title: string;
  description: string;
  image_uri: string;
  prep_time: number;
  cook_time: number;
  servings: number;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  ingredients: Ingredient[];
  steps: RecipeStep[];
};

export interface Ingredient {
  id: string;
  name: string;
  amount: string;
  unit: string;
}

export interface RecipeStep {
  id: string;
  step_number: number;
  instruction: string;
  timer_minutes?: number;
  is_completed?: boolean;
}

export interface Reel {
  id: string;
  title: string;
  video_url: string;
  thumbnail_url?: string;
  duration: number;
  user_id: string;
  user?: User;
  recipe_id?: string;
  recipe?: Recipe;
  like_count: number;
  comment_count: number;
  view_count: number;
  created_at: string;
  is_liked?: boolean;
}

export interface Comment {
  id: string;
  content: string;
  user_id: string;
  user?: User;
  recipe_id?: string;
  reel_id?: string;
  created_at: string;
}

export interface Notification {
  id: string;
  type: "like" | "comment" | "follow" | "recipe_suggestion";
  title: string;
  message: string;
  user_id: string;
  sender_id?: string;
  sender?: User;
  recipe_id?: string;
  reel_id?: string;
  is_read: boolean;
  created_at: string;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  difficulty?: "easy" | "medium" | "hard";
  max_prep_time?: number;
  max_cook_time?: number;
  ingredients?: string[];
  rating_min?: number;
}
