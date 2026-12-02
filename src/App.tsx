import { useState } from "react";
import { Header } from "./components/Header";
import { RecipeCard } from "./components/RecipeCard";
import { cuisines, recipes, type Cuisine } from "./recipes";

export function App() {
  const [filter, setFilter] = useState<Cuisine | "All">("All");
  const visible = filter === "All" ? recipes : recipes.filter((r) => r.cuisine === filter);

  return (
    <>
      <Header />
      <main className="page">
        <div className="page-head">
          <h1>Discover</h1>
          <p>Hand-picked recipes for this week.</p>
        </div>
        <div className="filters" role="tablist">
          {(["All", ...cuisines] as const).map((c) => (
            <button key={c} className={`chip${filter === c ? " active" : ""}`} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
        <ul className="recipe-list">
          {visible.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} onOpen={() => {}} />
          ))}
        </ul>
      </main>
    </>
  );
}
