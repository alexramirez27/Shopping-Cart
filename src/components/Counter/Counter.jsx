import TrashIcon from "../TrashIcon.jsx";
import styles from "./Counter.module.css";

export default function Counter({ quantity, decrement, increment, deletable = false}) {
    return (
        <div className={styles["counter-container"]}>
            {deletable && quantity === 1 ? ( 
                <button className={styles["btn-counter"]} onClick={decrement} aria-label="Remove item">
                    <TrashIcon />
                </button>
            ) : (
                <button className={styles["btn-counter"]} onClick={decrement} aria-label="Decrease quantity">-</button>
            )}
            <h2>{quantity}</h2>
            <button className={styles["btn-counter"]} onClick={increment} aria-label="Increase quantity">+</button>
        </div>
    );
}