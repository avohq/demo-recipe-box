import { CloseIcon } from "./icons";
import { Modal } from "./Modal";

export interface ShoppingItem {
  id: string;
  name: string;
  recipeId: string;
  recipeName: string;
  checked: boolean;
}

interface Props {
  items: ShoppingItem[];
  onToggle: (item: ShoppingItem) => void;
  onRemove: (item: ShoppingItem) => void;
  onClearChecked: () => void;
  onClose: () => void;
}

export function ShoppingList({ items, onToggle, onRemove, onClearChecked, onClose }: Props) {
  const checkedCount = items.filter((i) => i.checked).length;

  return (
    <Modal labelledBy="list-title" onClose={onClose} side>
      <h2 id="list-title">Shopping list</h2>
      {items.length === 0 ? (
        <p className="muted">Nothing here yet. Open a recipe and add its ingredients.</p>
      ) : (
        <ul className="shopping-list">
          {items.map((item) => (
            <li key={item.id} className={item.checked ? "checked" : ""}>
              <label>
                <input type="checkbox" checked={item.checked} onChange={() => onToggle(item)} />
                <span>{item.name}</span>
              </label>
              <span className="from">{item.recipeName}</span>
              <button className="remove" onClick={() => onRemove(item)} aria-label={`Remove ${item.name}`}>
                <CloseIcon />
              </button>
            </li>
          ))}
        </ul>
      )}
      {checkedCount > 0 && (
        <div className="actions">
          <button className="button" onClick={onClearChecked}>Clear checked ({checkedCount})</button>
        </div>
      )}
    </Modal>
  );
}
