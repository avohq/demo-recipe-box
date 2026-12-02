export type Cuisine = "Italian" | "Mexican" | "Indian" | "Japanese" | "Other";

export interface Recipe {
  id: string;
  name: string;
  cuisine: Cuisine;
  cookTimeMinutes: number;
  rating: number;
  description: string;
  ingredients: string[];
  steps: string[];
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
  {
    id: "r-101",
    name: "Weeknight Carbonara",
    cuisine: "Italian",
    cookTimeMinutes: 25,
    rating: 4.8,
    description: "Silky egg and pecorino sauce, crispy guanciale, lots of black pepper.",
    ingredients: ["Spaghetti", "Guanciale", "Eggs", "Pecorino Romano", "Black pepper"],
    steps: [
      "Bring a large pot of salted water to the boil and cook the spaghetti.",
      "Fry the guanciale in a dry pan until crisp.",
      "Whisk the eggs with grated pecorino and plenty of black pepper.",
      "Toss the drained pasta with the guanciale off the heat, then stir in the egg mixture with a splash of pasta water.",
    ],
  },
  {
    id: "r-102",
    name: "Black Bean Tacos",
    cuisine: "Mexican",
    cookTimeMinutes: 20,
    rating: 4.6,
    description: "Smoky black beans, quick-pickled onions and lime crema on warm corn tortillas.",
    ingredients: ["Corn tortillas", "Black beans", "Red onion", "Lime", "Sour cream", "Smoked paprika"],
    steps: [
      "Slice the onion thinly and cover with lime juice and a pinch of salt.",
      "Warm the beans with smoked paprika and mash lightly.",
      "Stir lime zest into the sour cream.",
      "Warm the tortillas, then fill with beans, onions and crema.",
    ],
  },
  {
    id: "r-103",
    name: "Chana Masala",
    cuisine: "Indian",
    cookTimeMinutes: 40,
    rating: 4.7,
    description: "Chickpeas simmered in a tangy tomato and ginger sauce with garam masala.",
    ingredients: ["Chickpeas", "Onion", "Tomatoes", "Ginger", "Garlic", "Garam masala"],
    steps: [
      "Soften the chopped onion in oil until golden.",
      "Add grated ginger and garlic and cook for a minute.",
      "Add the tomatoes and garam masala and simmer for 10 minutes.",
      "Stir in the chickpeas and simmer until thick.",
    ],
  },
  {
    id: "r-104",
    name: "Miso Salmon Rice Bowl",
    cuisine: "Japanese",
    cookTimeMinutes: 30,
    rating: 4.9,
    description: "Sweet-salty miso-glazed salmon over rice with cucumber and sesame.",
    ingredients: ["Salmon fillets", "White miso", "Honey", "Rice", "Cucumber", "Sesame seeds"],
    steps: [
      "Cook the rice.",
      "Mix the miso with honey and brush it over the salmon.",
      "Grill the salmon for 8 to 10 minutes until caramelised.",
      "Serve over rice with sliced cucumber and sesame seeds.",
    ],
  },
  {
    id: "r-105",
    name: "Lemon Ricotta Pasta",
    cuisine: "Italian",
    cookTimeMinutes: 15,
    rating: 4.5,
    description: "Pasta tossed with ricotta, lemon zest, parmesan and fresh basil.",
    ingredients: ["Rigatoni", "Ricotta", "Lemon", "Parmesan", "Basil"],
    steps: [
      "Cook the rigatoni in salted water.",
      "Mix the ricotta with lemon zest, lemon juice and grated parmesan.",
      "Toss the pasta with the ricotta and a splash of pasta water, then top with basil.",
    ],
  },
  {
    id: "r-106",
    name: "Chicken Tikka Skewers",
    cuisine: "Indian",
    cookTimeMinutes: 35,
    rating: 4.6,
    description: "Yogurt-marinated chicken, charred on skewers, with mint chutney.",
    ingredients: ["Chicken thighs", "Yogurt", "Tikka spice mix", "Lemon", "Mint"],
    steps: [
      "Mix the yogurt with the spice mix and lemon juice.",
      "Coat the diced chicken and leave it for at least 15 minutes.",
      "Thread onto skewers and grill until charred and cooked through.",
      "Blend mint with yogurt for a quick chutney and serve.",
    ],
  },
];
