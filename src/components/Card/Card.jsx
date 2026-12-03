import { useState, useEffect } from 'react';
import Counter from '../Counter/Counter.jsx';
import { MAX_CART_SIZE } from "../../constants.js";
import styles from "./Card.module.css";

function useImgAndName(id) {
    const [imgSrc, setImgSrc] = useState(null);
    const [itemError, setItemError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [productName, setProductName] = useState('');
    const [productPrice, setProductPrice] = useState(0);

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
                    setImgSrc(data.image);
                    setProductName(data.title);
                    setProductPrice(data.price);
                }
            } catch (error) {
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

    return { imgSrc, itemError, loading, productName, productPrice };
}

export default function Card({ id, addToCart, numItems }) {
    const { imgSrc, itemError, loading, productName, productPrice } = useImgAndName(id);
    const [quantity, setQuantity] = useState(1);

    const maxForCard = Math.max(0, MAX_CART_SIZE - numItems);
    const cartFull = maxForCard === 0;
    const shownQuantity = Math.min(quantity, Math.max(1, maxForCard));

    const decrementQuantity = () => setQuantity((q) => Math.max(1, q - 1));
    const incrementQuantity = () => setQuantity((q) => Math.min(maxForCard, q + 1));

    const handleAddToCart = () => {
        if (cartFull) { 
            return;
        }
        addToCart(id, productName, productPrice, imgSrc, shownQuantity);
        setQuantity(1);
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
                    {/* <div className={styles["card-text-content"]}> */}
                    <h3 className={styles["product-name"]}>{productName}</h3>
                    <h2 className={styles["product-price"]}>{`$${productPrice.toFixed(2)}`}</h2>
                    <div className={styles["counter-div"]}>
                        <Counter 
                            quantity={shownQuantity}
                            decrement={decrementQuantity}
                            increment={incrementQuantity}
                            setQuantity={setQuantity}
                            max={Math.max(1, maxForCard)}
                            disabled={cartFull}
                        />
                    </div>
                    {/* </div> */}
                    <button className={styles["btn-add-to-cart"]} onClick={handleAddToCart} disabled={cartFull}>
                        {cartFull ? "Cart is Full" : "Add to Cart"}
                    </button>
                </>
            )}
        </div>
    );
}
