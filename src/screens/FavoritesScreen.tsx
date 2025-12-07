import React from "react";
import { View, Text, FlatList } from "react-native";
import { useFavorites } from "../hooks/useFavorites";
import { PostCard } from "../components/PostCard";
import { useNavigation } from "@react-navigation/native";

export const FavoritesScreen = () => {
  const nav = useNavigation<any>();
  const { favorites } = useFavorites();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20 }}>Favorites</Text>

      <FlatList
        data={favorites}
        keyExtractor={(id) => id}
        renderItem={({ item }) => (
          <PostCard
            id={item}
            title={`Favorite ${item}`}
            body='Open to view details'
            onPress={() => nav.navigate("Details", { id: item })}
          />
        )}
        ListEmptyComponent={<Text>No favorites yet</Text>}
      />
    </View>
  );
};
