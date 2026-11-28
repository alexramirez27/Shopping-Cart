import { useState, useEffect } from 'react';
import Counter from '../Counter/Counter.jsx';
import styles from "./Card.module.css";

function useImgAndName(id) {
    const [imgSrc, setImgSrc] = useState(null);
    const [itemError, setItemError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [productName, setProductName] = useState('');

    useEffect(() => {
        let ignore = false;

        setLoading(true);
        setItemError(null);

        const fetchData = async () => {
            try {
                const response = await fetch(`https://fakestoreapi.com/products/${id}`);
                
                if (!response.ok) {
                    throw new Error('Could not fetch resource.');
                }

                const data = await response.json();
                if (!ignore) {
                    // console.log(data.image);
                    setImgSrc(data.image);
                    setProductName(data.title);
                }
            } catch (error) {
                // console.error(error);
                if (!ignore) {
                    setItemError(error);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };
        fetchData();
        return () => { ignore = true; };
    }, [id]);

    return { imgSrc, itemError, loading, productName };
}

export default function Card({ id, addToCart }) {
    const { imgSrc, itemError, loading, productName } = useImgAndName(id);

    const [quantity, setQuantity] = useState(1);

    const decrementQuantity = () => setQuantity((q) => Math.max(1, q - 1));
    
    const incrementQuantity = () => setQuantity((q) => Math.min(99, q + 1));

    const resetQuantity = () => {
        setQuantity(1);
    };

    const handleAddToCart = () => {
        addToCart(id, productName, imgSrc, quantity);
        resetQuantity();
    };

    return (
        <div className={styles.card}>
            {loading ? ( 
                <p className={styles["loading-or-error"]}>Loading...</p> 
            ) : itemError ? (
                <p className={styles["loading-or-error"]}>A network error was encountered</p>
            ) : (
                <>
                    <img src={imgSrc} alt={productName} />
                    <h3 className={styles["product-name"]}>{productName}</h3>
                    <div className={styles["counter-div"]}>
                        <Counter 
                            quantity={quantity}
                            decrement={decrementQuantity}
                            increment={incrementQuantity}
                        />
                    </div>
                    <button className={styles["btn-add-to-cart"]} onClick={handleAddToCart}>Add to Cart</button>
                </>
            )}
        </div>
    );
}
