import { useState } from "react";
import Counter from "../Counter/Counter.jsx";
import styles from "./CartItem.module.css";

export default function CartItem({
    id, 
    productName,
    productPrice, 
    imgSrc, 
    quantityArg, 
    removeFromCart, 
    addToCart,
    updateQuantity
}) {
    const quantity = quantityArg;

    const decrementQuantity = () => {
        if (quantity === 1) {
            removeFromCart(id);
        } else {
            updateQuantity(id, quantity - 1);
        }
    };

    const incrementQuantity = () => {
        addToCart(id, productName, productPrice, imgSrc, 1);
    };

    return (
        <div className={styles.item}>
            <img src={imgSrc} alt={productName} />
            <div className={styles["right-side"]}>
                <h2>{productName}</h2>
                <div className={styles["right-side-text"]}>
                    <h2 className={styles["product-price"]}>{`$${productPrice.toFixed(2)}`}</h2>
                    <div className={styles["counter-and-delete"]}>
                        <Counter 
                            quantity={quantity}
                            decrement={decrementQuantity}
                            increment={incrementQuantity}
                            deletable={true}
                        />
                        <button 
                            className={styles["btn-delete"]}
                            onClick={() => removeFromCart(id)}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}