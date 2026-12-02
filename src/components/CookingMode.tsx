import { useState } from "react";
import type { Recipe } from "../recipes";
import { Modal } from "./Modal";

interface Props {
  recipe: Recipe;
  onFinish: () => void;
  // Called when the user leaves before finishing, with the step they were on (0-based).
  onExit: (stepIndex: number) => void;
  onClose: () => void;
}

export function CookingMode({ recipe, onFinish, onExit, onClose }: Props) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const total = recipe.steps.length;
  const last = step === total - 1;

  if (done) {
    return (
      <Modal labelledBy="cooking-title" onClose={onClose}>
        <h2 id="cooking-title">Enjoy your {recipe.name}!</h2>
        <p>You finished all {total} steps.</p>
        <div className="actions">
          <button className="button primary" onClick={onClose}>Done</button>
        </div>
      </Modal>
    );
  }

  const finish = () => {
    onFinish();
    setDone(true);
  };

  return (
    <Modal labelledBy="cooking-title" onClose={() => onExit(step)}>
      <p className="eyebrow">Cooking · Step {step + 1} of {total}</p>
      <h2 id="cooking-title">{recipe.name}</h2>
      <div className="progress"><div style={{ width: `${((step + 1) / total) * 100}%` }} /></div>
      <p className="step-text">{recipe.steps[step]}</p>
      <div className="actions">
        <button className="button" onClick={() => setStep(step - 1)} disabled={step === 0}>Back</button>
        <button className="button primary" onClick={last ? finish : () => setStep(step + 1)}>
          {last ? "Finish" : "Next step"}
        </button>
      </div>
    </Modal>
  );
}
