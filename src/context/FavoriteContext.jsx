import { createContext, useState, useEffect } from "react";

export const FavoriteContext = createContext();

function FavoriteProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  const addFavorite = (song) => {
    const exists = favorites.find(
      (item) => item.title === song.title
    );

    if (!exists) {
      setFavorites([...favorites, song]);
    }
  };

  const removeFavorite = (title) => {
    setFavorites(
      favorites.filter(
        (song) => song.title !== title
      )
    );
  };

  return (
    <FavoriteContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}

export default FavoriteProvider;