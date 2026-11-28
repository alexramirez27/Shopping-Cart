import { Fragment } from "react";
import { useOutletContext } from "react-router";
import styles from "./CartPage.module.css";
import CartItem from "../CartItem/CartItem.jsx";

export default function CartPage() {
    const { cart, addToCart, removeFromCart, updateQuantity } = useOutletContext();

    return (
        <div className={styles["cart-page-container"]}>
            {cart.length > 0 && <hr />}
            {cart.map((cartItem) => (
                <Fragment key={cartItem.productId}>
                    <CartItem 
                        id={cartItem.productId}
                        productName={cartItem.productName}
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
    );
}