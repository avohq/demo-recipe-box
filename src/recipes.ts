export type Cuisine = "Italian" | "Mexican" | "Indian" | "Japanese" | "Other";

export interface Recipe {
  id: string;
  name: string;
  cuisine: Cuisine;
  cookTimeMinutes: number;
  rating: number;
  description: string;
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
  { id: "r-101", name: "Weeknight Carbonara", cuisine: "Italian", cookTimeMinutes: 25, rating: 4.8, description: "Silky egg and pecorino sauce, crispy guanciale, lots of black pepper." },
  { id: "r-102", name: "Black Bean Tacos", cuisine: "Mexican", cookTimeMinutes: 20, rating: 4.6, description: "Smoky black beans, quick-pickled onions and lime crema on warm corn tortillas." },
  { id: "r-103", name: "Chana Masala", cuisine: "Indian", cookTimeMinutes: 40, rating: 4.7, description: "Chickpeas simmered in a tangy tomato and ginger sauce with garam masala." },
  { id: "r-104", name: "Miso Salmon Rice Bowl", cuisine: "Japanese", cookTimeMinutes: 30, rating: 4.9, description: "Sweet-salty miso-glazed salmon over rice with cucumber and sesame." },
  { id: "r-105", name: "Lemon Ricotta Pasta", cuisine: "Italian", cookTimeMinutes: 15, rating: 4.5, description: "Pasta tossed with ricotta, lemon zest, parmesan and fresh basil." },
  { id: "r-106", name: "Chicken Tikka Skewers", cuisine: "Indian", cookTimeMinutes: 35, rating: 4.6, description: "Yogurt-marinated chicken, charred on skewers, with mint chutney." },
];
