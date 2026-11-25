import { Link } from "react-router";
import CartIcon from '../CartIcon.jsx';
import styles from './Nav.module.css';

export default function Nav() {
    return (
        <nav>
            <Link to="home" className={styles["nav-btn"]}>Home</Link>
            <Link to="shop" className={styles["nav-btn"]}>Shop</Link>
            <Link to="cart" className={`${styles["nav-btn"]} ${styles["cart-container"]}`}>
                <div className={styles["count-and-cart"]}>
                    <h2>99</h2>
                    <CartIcon />
                </div>
                Cart
            </Link>
        </nav>
    );
}