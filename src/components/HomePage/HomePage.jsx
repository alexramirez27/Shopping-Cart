import ShopIcon from "../ShopIcon.jsx";
import styles from './HomePage.module.css';

export default function HomePage() {
    return (
        <div className={styles["home-page-container"]}>
            <h2>Welcome<br/>to our shop</h2>
            <ShopIcon />
        </div>
    );
}