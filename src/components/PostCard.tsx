import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useThemeCtx } from "../context/ThemeContext";
import { useFavorites } from "../hooks/useFavorites";

interface Props {
  id: string;
  title: string;
  body: string;
  onPress: () => void;
}

export const PostCard = ({ id, title, body, onPress }: Props) => {
  const { theme } = useThemeCtx();
  const { favorites, toggleFavorite } = useFavorites();

  const isFav = favorites.includes(id);

  return (
    <TouchableOpacity
      style={{
        padding: 16,
        marginVertical: 8,
        borderRadius: 8,
        backgroundColor: theme === "light" ? "#fff" : "#333",
      }}
      onPress={onPress}
    >
      <Text
        style={{ fontSize: 18, color: theme === "light" ? "#000" : "#fff" }}
      >
        {title}
      </Text>

      <Text
        style={{
          marginTop: 6,
          color: theme === "light" ? "#555" : "#bbb",
        }}
      >
        {body}
      </Text>

      <TouchableOpacity onPress={() => toggleFavorite(id)}>
        <Text style={{ marginTop: 10, fontSize: 18 }}>
          {isFav ? "⭐ Remove Favorite" : "☆ Add to Favorite"}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
