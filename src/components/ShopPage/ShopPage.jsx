import { useState } from 'react';
import Card from "../Card/Card.jsx";
import styles from './ShopPage.module.css';

export default function ShopPage() {
    const pokemonNames = [
        'pikachu', 'bulbasaur', 'charmander', 'squirtle', 'weedle', 
        'jigglypuff', 'gloom', 'meowth', 'abra', 'golem',
        'grimer', 'haunter', 'onix', 'voltorb', 'horsea',
        'goldeen', 'ditto', 'eevee', 'kabuto', 'mewtwo', 
        'paras', 'staryu'
    ];

    const [pokemons, setPokemons] = useState(pokemonNames);
    const [score, setScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);
    const [clickedPokemons, setClickedPokemons] = useState(() => new Set());

    // const shufflePokemons = () => {
    //     setPokemons(prev => {
    //         const pokemonsCopy = [...prev];

    //         for (let i = pokemonsCopy.length - 1; i > 0; i--) {
    //             const j = Math.floor(Math.random() * (i + 1));
    //             [pokemonsCopy[i], pokemonsCopy[j]] = [pokemonsCopy[j], pokemonsCopy[i]];
    //         }

    //         return pokemonsCopy;
    //     });
    // };
    
    // const cardClick = (pokemonName) => {
    //     shufflePokemons();

    //     if (clickedPokemons.has(pokemonName)) {
    //         setClickedPokemons(new Set());
    //         setScore(0);
    //     } else {
    //         setClickedPokemons(prev => new Set(prev).add(pokemonName));
    //         setScore(s => s + 1);
    //         if (score === bestScore) {
    //             setBestScore(b => b + 1);
    //         }
    //     }
    // };

    return (
        <div className={styles["home-page-container"]}>
            <div className={styles["main-content"]}>
                <div className={styles["card-container"]}>
                    {pokemons.map(pokemon => 
                        <Card 
                            key={pokemon} 
                            pokemonName={pokemon} 
                        />
                    )}
                </div>
            </div>
        </div>
    );
}