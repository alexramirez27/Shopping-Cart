import { useState } from "react";
import TrashIcon from "../TrashIcon.jsx";
import styles from "./Counter.module.css";

export default function Counter({
  quantity,
  decrement,
  increment,
  setQuantity,
  min = 1,
  max = 99,
  deletable = false,
  disabled = false,
}) {
  const [draft, setDraft] = useState(null);

  const commit = () => {
    if (draft === null) {
      return; 
    }
    const parsed = parseInt(draft, 10);
    const next = Number.isNaN(parsed) ? quantity : Math.min(max, Math.max(min, parsed));
    setQuantity(next);
    setDraft(null);
  };

  return (
    <div className={styles["counter-container"]}>
      {deletable && quantity === 1 ? (
        <button 
          className={styles["btn-counter"]} 
          onClick={decrement} 
          aria-label="Remove item" 
          disabled={disabled}
        >
            <TrashIcon />
        </button>
      ) : (
        <button 
          className={styles["btn-counter"]} 
          onClick={decrement} 
          aria-label="Decrease quantity" 
          disabled={disabled}
        >
            -
        </button>
      )}

      {setQuantity ? (
        <input
          className={styles["quantity-input"]}
          type="text"
          inputMode="numeric"
          aria-label="Quantity"
          value={draft ?? String(quantity)}
          onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
          onBlur={commit}
          onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
          disabled={disabled}
        />
      ) : (
        <span>{quantity}</span>
      )}

      <button 
        className={styles["btn-counter"]} 
        onClick={increment} aria-label="Increase quantity" 
        disabled={disabled}
      >
          +
      </button>
    </div>
  );
}