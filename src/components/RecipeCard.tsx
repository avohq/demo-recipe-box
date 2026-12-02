import { cuisineCode, type Recipe } from "../recipes";
import { BookmarkIcon, ClockIcon, StarIcon } from "./icons";

interface Props {
  recipe: Recipe;
  saved: boolean;
  onOpen: (recipe: Recipe) => void;
  onSave: (recipe: Recipe) => void;
}

export function RecipeCard({ recipe, saved, onOpen, onSave }: Props) {
  const open = () => {
    // TODO(Avo): track that a recipe was viewed, e.g. Avo.recipeViewed({ ... }).
    // The recipe (id, name, cuisine, cook time) is available as `recipe`.
    onOpen(recipe);
  };

  const save = () => {
    // TODO(Avo): track that a recipe was saved, e.g. Avo.recipeSaved({ ... }).
    // The signed-in user is available from `currentUser` in ../session.
    onSave(recipe);
  };

  return (
    <li className="recipe">
      <div className={`recipe-tile cuisine-${recipe.cuisine.toLowerCase()}`}>{cuisineCode[recipe.cuisine]}</div>
      <div className="recipe-body">
        <button className="recipe-name" onClick={open}>
          {recipe.name}
        </button>
        <RecipeMeta recipe={recipe} />
      </div>
      <button className={`save${saved ? " saved" : ""}`} onClick={save} disabled={saved}>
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

