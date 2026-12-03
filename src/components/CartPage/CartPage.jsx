import { Fragment, useMemo } from "react";
import { useOutletContext } from "react-router";
import styles from "./CartPage.module.css";
import CartItem from "../CartItem/CartItem.jsx";

export default function CartPage() {
    const { cart, numItems, addToCart, removeFromCart, updateQuantity } = useOutletContext();
    const totalPrice = useMemo(() => 
        cart.reduce((total, cartItem) => total + cartItem.productPrice * cartItem.quantity, 0), 
    [cart]);

    return (
        <div className={styles["cart-page"]}>
            <div className={styles["checkout-container"]}>
                {numItems > 0 && 
                <>
                    <hr /> 
                    <div className={styles["checkout-container-internal"]}>
                        <h2>Subtotal ({numItems} item{numItems > 1 && 's'}): ${totalPrice.toFixed(2)}</h2>
                        <button className={styles["btn-proceed-to-checkout"]}>
                            Proceed to Checkout
                        </button>
                    </div>
                    <hr />
                </>} 
            </div>
            <div className={styles["items-container"]}>
                {cart.length > 0 && <hr />}
                {cart.map((cartItem) => (
                    <Fragment key={cartItem.productId}>
                        <CartItem 
                            id={cartItem.productId}
                            productName={cartItem.productName}
                            productPrice={cartItem.productPrice}
                            imgSrc={cartItem.imgSrc}
                            quantityArg={cartItem.quantity}
                            removeFromCart={removeFromCart}
                            addToCart={addToCart}
                            updateQuantity={updateQuantity}
                        />
                        <hr /> 
                    </Fragment>)
                )}
            </div>
        </div>
    );
}