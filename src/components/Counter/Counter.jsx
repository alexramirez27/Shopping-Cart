import { useState } from 'react';
import styles from "./Counter.module.css";

export default function Counter() {
    const [counter, setCounter] = useState(1);

    const decrementCounter = () => {
        if (counter > 1) {
            setCounter(c => c - 1);
        }
    }

    const incrementCounter = () => {
        if (counter < 99) {
            setCounter(c => c + 1);
        }
    }

    return (
        <div className={styles["counter-container"]}>
            <button className={styles["btn-counter"]} onClick={decrementCounter}>-</button>
            <h2>{counter}</h2>
            <button className={styles["btn-counter"]} onClick={incrementCounter}>+</button>
        </div>
    );
}