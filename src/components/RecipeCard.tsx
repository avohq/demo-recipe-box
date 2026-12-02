import { cuisineCode, type Recipe } from "../recipes";
import { BookmarkIcon, ClockIcon, StarIcon } from "./icons";

interface Props {
  recipe: Recipe;
  saved: boolean;
  onOpen: (recipe: Recipe) => void;
  onToggleSave: (recipe: Recipe) => void;
}

export function RecipeCard({ recipe, saved, onOpen, onToggleSave }: Props) {
  return (
    <li className="recipe">
      <div className={`recipe-tile cuisine-${recipe.cuisine.toLowerCase()}`}>{cuisineCode[recipe.cuisine]}</div>
      <div className="recipe-body">
        <button className="recipe-name" onClick={() => onOpen(recipe)}>
          {recipe.name}
        </button>
        <RecipeMeta recipe={recipe} />
      </div>
      <button className={`save${saved ? " saved" : ""}`} onClick={() => onToggleSave(recipe)} aria-pressed={saved}>
        <BookmarkIcon filled={saved} />
        {saved ? "Saved" : "Save recipe"}
      </button>
    </li>
  );
}

export function RecipeMeta({ recipe }: { recipe: Recipe }) {
  return (
    <div className="recipe-meta">
      <span>{recipe.cuisine}</span>
      <span className="meta-item"><ClockIcon /> {recipe.cookTimeMinutes} min</span>
      <span className="meta-item rating"><StarIcon /> {recipe.rating.toFixed(1)}</span>
    </div>
  );
}
