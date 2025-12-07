import { favoritePostsVar } from "../apollo/client";
import { useReactiveVar } from "@apollo/client/react";

export const useFavorites = () => {
  const favorites = useReactiveVar(favoritePostsVar);

  const toggleFavorite = (id: string) => {
    if (favorites.includes(id)) {
      favoritePostsVar(favorites.filter((p) => p !== id));
    } else {
      favoritePostsVar([...favorites, id]);
    }
  };

  return { favorites, toggleFavorite };
};
