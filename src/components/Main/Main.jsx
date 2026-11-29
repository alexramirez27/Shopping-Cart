import { useState } from 'react';
import { useParams } from "react-router";
import { Outlet } from "react-router";
import Card from "../Card/Card.jsx";

import HomePage from '../HomePage/HomePage.jsx';
import ShopPage from '../ShopPage/ShopPage.jsx';
import CartPage from '../CartPage/CartPage.jsx';

import "./Main.css";

export default function Main({ cart, numItems, addToCart, removeFromCart, updateQuantity }) { 
    return (
        <main>
            <Outlet context={{ cart, numItems, addToCart, removeFromCart, updateQuantity }} />
        </main>
    );
}