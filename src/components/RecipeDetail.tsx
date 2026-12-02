import { useEffect } from "react";
import { cuisineCode, type Recipe } from "../recipes";
import { CloseIcon } from "./icons";
import { RecipeMeta } from "./RecipeCard";

interface Props {
  recipe: Recipe;
  onClose: () => void;
}

export function RecipeDetail({ recipe, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="detail" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(e) => e.stopPropagation()}>
        <button className="detail-close" onClick={onClose} aria-label="Close" autoFocus>
          <CloseIcon />
        </button>
        <div className={`recipe-tile cuisine-${recipe.cuisine.toLowerCase()}`}>{cuisineCode[recipe.cuisine]}</div>
        <h2 id="detail-title">{recipe.name}</h2>
        <RecipeMeta recipe={recipe} />
        <p>{recipe.description}</p>
      </div>
    </div>
  );
}
