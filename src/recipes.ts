export type Cuisine = "Italian" | "Mexican" | "Indian" | "Japanese" | "Other";

export interface Recipe {
  id: string;
  name: string;
  cuisine: Cuisine;
  cookTimeMinutes: number;
  rating: number;
}

export const cuisines: Cuisine[] = ["Italian", "Mexican", "Indian", "Japanese"];

export const cuisineCode: Record<Cuisine, string> = {
  Italian: "IT",
  Mexican: "MX",
  Indian: "IN",
  Japanese: "JP",
  Other: "OT",
};

export const recipes: Recipe[] = [
  { id: "r-101", name: "Weeknight Carbonara", cuisine: "Italian", cookTimeMinutes: 25, rating: 4.8 },
  { id: "r-102", name: "Black Bean Tacos", cuisine: "Mexican", cookTimeMinutes: 20, rating: 4.6 },
  { id: "r-103", name: "Chana Masala", cuisine: "Indian", cookTimeMinutes: 40, rating: 4.7 },
  { id: "r-104", name: "Miso Salmon Rice Bowl", cuisine: "Japanese", cookTimeMinutes: 30, rating: 4.9 },
  { id: "r-105", name: "Lemon Ricotta Pasta", cuisine: "Italian", cookTimeMinutes: 15, rating: 4.5 },
  { id: "r-106", name: "Chicken Tikka Skewers", cuisine: "Indian", cookTimeMinutes: 35, rating: 4.6 },
];
