import { useEffect, useState } from "react";
import { CookingMode } from "./components/CookingMode";
import { Header } from "./components/Header";
import { SearchIcon } from "./components/icons";
import { RecipeCard } from "./components/RecipeCard";
import { RecipeDetail } from "./components/RecipeDetail";
import { ShoppingList, type ShoppingItem } from "./components/ShoppingList";
import { cuisines, recipes, type Cuisine, type Recipe } from "./recipes";

type Filter = Cuisine | "All" | "Saved";

// Every user action in the app is handled here. Each one is marked with a TODO(Avo)
// where you'd track it. Event names in the TODOs are only suggestions; use the ones
// in your tracking plan.
export function App() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);
  const [openRecipe, setOpenRecipe] = useState<Recipe | null>(null);
  const [cookingRecipe, setCookingRecipe] = useState<Recipe | null>(null);
  const [listOpen, setListOpen] = useState(false);

  const q = query.trim().toLowerCase();
  const visible = recipes.filter(
    (r) =>
      (filter === "All" || (filter === "Saved" ? savedIds.has(r.id) : r.cuisine === filter)) &&
      (!q || r.name.toLowerCase().includes(q) || r.ingredients.some((i) => i.toLowerCase().includes(q))),
  );

  // A shared link (?recipe=<id>) opens that recipe when the app loads.
  useEffect(() => {
    const shared = recipes.find((r) => r.id === new URLSearchParams(window.location.search).get("recipe"));
    if (shared) {
      openDetail(shared, "Shared link");
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  const changeFilter = (next: Filter) => {
    // TODO(Avo): track the filter change, e.g. "Recipes Filtered" with the filter (`next`).
    setFilter(next);
  };

  const search = () => {
    // TODO(Avo): track a search, e.g. "Search Completed" with the query and `visible.length` results.
    // The list filters as you type; this runs when the user presses Enter.
  };

  const openDetail = (recipe: Recipe, source: "Recipe list" | "Shared link") => {
    // TODO(Avo): track that a recipe was viewed, e.g. "Recipe Viewed" with the recipe and `source`.
    setOpenRecipe(recipe);
  };

  const toggleSave = (recipe: Recipe) => {
    const saving = !savedIds.has(recipe.id);
    // TODO(Avo): track "Recipe Saved" or "Recipe Unsaved" (`saving` says which).
    // The signed-in user is `currentUser` in ./session.
    setSavedIds((ids) => {
      const next = new Set(ids);
      if (saving) next.add(recipe.id);
      else next.delete(recipe.id);
      return next;
    });
  };

  const rate = (recipe: Recipe, stars: number) => {
    // TODO(Avo): track the rating, e.g. "Recipe Rated" with the recipe and `stars` (1-5).
    setRatings((r) => ({ ...r, [recipe.id]: stars }));
  };

  const share = (recipe: Recipe) => {
    // TODO(Avo): track the share, e.g. "Recipe Shared" with the recipe.
    const url = `${window.location.origin}/?recipe=${recipe.id}`;
    return navigator.clipboard.writeText(url);
  };

  const addToList = (recipe: Recipe) => {
    const newItems = recipe.ingredients
      .map((name) => ({ id: `${recipe.id}:${name}`, name, recipeId: recipe.id, recipeName: recipe.name, checked: false }))
      .filter((item) => !shoppingList.some((i) => i.id === item.id));
    // TODO(Avo): track it, e.g. "Shopping List Items Added" with the recipe and `newItems.length`.
    setShoppingList((list) => [...list, ...newItems]);
  };

  const openList = () => {
    // TODO(Avo): track it, e.g. "Shopping List Viewed" with `shoppingList.length` items.
    setListOpen(true);
  };

  const toggleItem = (item: ShoppingItem) => {
    // TODO(Avo): track checking an item off, e.g. "Shopping List Item Checked" (when `!item.checked`).
    setShoppingList((list) => list.map((i) => (i.id === item.id ? { ...i, checked: !i.checked } : i)));
  };

  const removeItem = (item: ShoppingItem) => {
    // TODO(Avo): track it, e.g. "Shopping List Item Removed".
    setShoppingList((list) => list.filter((i) => i.id !== item.id));
  };

  const clearChecked = () => {
    // TODO(Avo): track it, e.g. "Shopping List Cleared" with how many items were removed.
    setShoppingList((list) => list.filter((i) => !i.checked));
  };

  const startCooking = (recipe: Recipe) => {
    // TODO(Avo): track the start of the cooking funnel, e.g. "Cooking Mode Started" with the recipe.
    setOpenRecipe(null);
    setCookingRecipe(recipe);
  };

  const finishCooking = (recipe: Recipe) => {
    // TODO(Avo): track the end of the funnel, e.g. "Cooking Mode Completed" with the recipe.
  };

  const exitCooking = (recipe: Recipe, stepIndex: number) => {
    // TODO(Avo): track a drop-off, e.g. "Cooking Mode Exited" with the step reached (`stepIndex + 1`)
    // out of `recipe.steps.length`.
    setCookingRecipe(null);
  };

  const listCount = shoppingList.filter((i) => !i.checked).length;

  return (
    <>
      <Header listCount={listCount} onOpenList={openList} />
      <main className="page">
        <div className="page-head">
          <h1>Discover</h1>
          <p>Hand-picked recipes for this week.</p>
        </div>
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            search();
          }}
        >
          <SearchIcon />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes or ingredients"
            aria-label="Search recipes or ingredients"
          />
        </form>
        <div className="filters">
          {(["All", ...cuisines, "Saved"] as const).map((c) => (
            <button key={c} className={`chip${filter === c ? " active" : ""}`} aria-pressed={filter === c} onClick={() => changeFilter(c)}>
              {c === "Saved" ? `Saved (${savedIds.size})` : c}
            </button>
          ))}
        </div>
        {visible.length > 0 ? (
          <ul className="recipe-list">
            {visible.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                saved={savedIds.has(recipe.id)}
                onOpen={(r) => openDetail(r, "Recipe list")}
                onToggleSave={toggleSave}
              />
            ))}
          </ul>
        ) : (
          <p className="empty">
            {filter === "Saved" && !q ? "You haven't saved any recipes yet." : "No recipes match."}
          </p>
        )}
      </main>

      {openRecipe && (
        <RecipeDetail
          recipe={openRecipe}
          rating={ratings[openRecipe.id] ?? 0}
          onList={openRecipe.ingredients.every((name) => shoppingList.some((i) => i.id === `${openRecipe.id}:${name}`))}
          onRate={(stars) => rate(openRecipe, stars)}
          onShare={() => share(openRecipe)}
          onAddToList={() => addToList(openRecipe)}
          onStartCooking={() => startCooking(openRecipe)}
          onClose={() => setOpenRecipe(null)}
        />
      )}
      {cookingRecipe && (
        <CookingMode
          recipe={cookingRecipe}
          onFinish={() => finishCooking(cookingRecipe)}
          onExit={(stepIndex) => exitCooking(cookingRecipe, stepIndex)}
          onClose={() => setCookingRecipe(null)}
        />
      )}
      {listOpen && (
        <ShoppingList
          items={shoppingList}
          onToggle={toggleItem}
          onRemove={removeItem}
          onClearChecked={clearChecked}
          onClose={() => setListOpen(false)}
        />
      )}
    </>
  );
}
