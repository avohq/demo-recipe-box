import { useState } from "react";
import { cuisineCode, type Recipe } from "../recipes";
import { CheckIcon, ListIcon, ShareIcon, StarIcon } from "./icons";
import { Modal } from "./Modal";
import { RecipeMeta } from "./RecipeCard";

interface Props {
  recipe: Recipe;
  rating: number;
  onList: boolean;
  onRate: (stars: number) => void;
  onShare: () => Promise<void>;
  onAddToList: () => void;
  onStartCooking: () => void;
  onClose: () => void;
}

export function RecipeDetail({ recipe, rating, onList, onRate, onShare, onAddToList, onStartCooking, onClose }: Props) {
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed">("idle");

  const share = () =>
    onShare().then(
      () => setShareState("copied"),
      () => setShareState("failed"),
    );

  return (
    <Modal labelledBy="detail-title" onClose={onClose}>
      <div className={`recipe-tile cuisine-${recipe.cuisine.toLowerCase()}`}>{cuisineCode[recipe.cuisine]}</div>
      <h2 id="detail-title">{recipe.name}</h2>
      <RecipeMeta recipe={recipe} />
      <p>{recipe.description}</p>

      <div className="your-rating">
        <span>Your rating</span>
        {[1, 2, 3, 4, 5].map((stars) => (
          <button
            key={stars}
            className={`star${stars <= rating ? " on" : ""}`}
            onClick={() => onRate(stars)}
            aria-label={`Rate ${stars} out of 5`}
            aria-pressed={stars === rating}
          >
            <StarIcon size={20} />
          </button>
        ))}
      </div>

      <h3>Ingredients</h3>
      <ul className="ingredients">
        {recipe.ingredients.map((i) => <li key={i}>{i}</li>)}
      </ul>

      <div className="actions">
        <button className="button primary" onClick={onStartCooking}>Start cooking</button>
        <button className="button" onClick={onAddToList} disabled={onList}>
          {onList ? <><CheckIcon /> On your list</> : <><ListIcon /> Add to shopping list</>}
        </button>
        <button className="button" onClick={share}>
          <ShareIcon />
          {shareState === "copied" ? "Link copied" : shareState === "failed" ? "Couldn't copy" : "Share"}
        </button>
      </div>
    </Modal>
  );
}
