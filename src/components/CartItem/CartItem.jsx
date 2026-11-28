import { useState } from "react";
import Counter from "../Counter/Counter.jsx";
import styles from "./CartItem.module.css";

export default function CartItem({
    id, 
    productName, 
    imgSrc, 
    quantityArg, 
    removeFromCart, 
    addToCart,
    updateQuantity
}) {
    const [quantity, setQuantity] = useState(quantityArg);

    const decrementQuantity = () => {
        if (quantity - 1 === 0) {
            removeFromCart(id);
        } else {
            updateQuantity(id, quantity - 1);
        }
        setQuantity((q) => Math.max(0, q - 1));
    };
    
    const incrementQuantity = () => {
        addToCart(id, productName, imgSrc, 1);
        setQuantity((q) => Math.min(99, q + 1));
    };

    return (
        <div className={styles.item}>
            <img src={imgSrc} alt={productName} />
            <div className={styles["right-side"]}>
                <h2>{productName}</h2>
                <div className={styles["counter-and-delete"]}>
                    <Counter 
                        quantity={quantity}
                        decrement={decrementQuantity}
                        increment={incrementQuantity}
                        deletable={true}
                    />
                    <button onClick={() => removeFromCart(id)}>Delete</button>
                </div>
            </div>
        </div>
    );
}