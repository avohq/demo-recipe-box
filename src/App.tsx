import { useState } from "react";
import { Header } from "./components/Header";
import { RecipeCard } from "./components/RecipeCard";
import { RecipeDetail } from "./components/RecipeDetail";
import { cuisines, recipes, type Cuisine, type Recipe } from "./recipes";

export function App() {
  const [filter, setFilter] = useState<Cuisine | "All">("All");
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [openRecipe, setOpenRecipe] = useState<Recipe | null>(null);
  const visible = filter === "All" ? recipes : recipes.filter((r) => r.cuisine === filter);

  const save = (recipe: Recipe) => setSavedIds((ids) => new Set(ids).add(recipe.id));

  return (
    <>
      <Header />
      <main className="page">
        <div className="page-head">
          <h1>Discover</h1>
          <p>Hand-picked recipes for this week.</p>
        </div>
        <div className="filters">
          {(["All", ...cuisines] as const).map((c) => (
            <button key={c} className={`chip${filter === c ? " active" : ""}`} aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
        <ul className="recipe-list">
          {visible.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              saved={savedIds.has(recipe.id)}
              onOpen={setOpenRecipe}
              onSave={save}
            />
          ))}
        </ul>
      </main>
      {openRecipe && <RecipeDetail recipe={openRecipe} onClose={() => setOpenRecipe(null)} />}
    </>
  );
}
