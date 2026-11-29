// import { useState } from 'react';
import { useOutletContext } from "react-router";
import Card from "../Card/Card.jsx";
import styles from './ShopPage.module.css';

export default function ShopPage() {
    const { addToCart, numItems } = useOutletContext();

    const productIds = [
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 
        12, 13, 14, 15, 16, 17, 18, 19, 20
    ];

    return (
        <div className={styles["home-page-container"]}>
            <div className={styles["main-content"]}>
                <div className={styles["card-container"]}>
                    {productIds.map(productId => 
                        <Card 
                            key={productId} 
                            id={productId} 
                            addToCart={addToCart}
                            numItems={numItems}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}