import React from "react";
import { View, FlatList, ActivityIndicator, Text, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { PostCard } from "../components/PostCard";
import { usePagination } from "../hooks/usePagination";
import { useThemeCtx } from "../context/ThemeContext";

export const PostListScreen = () => {
  const nav = useNavigation<any>();
  const { data, loading, error, loadMore } = usePagination();
  const { theme, toggleTheme } = useThemeCtx();

  if (loading && !data) {
    return <ActivityIndicator size='large' style={{ marginTop: 40 }} />;
  }

  if (error) {
    return (
      <View style={{ alignItems: "center", marginTop: 40 }}>
        <Text>Error loading posts</Text>
        <Button title='Retry' onPress={() => {}} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <Button title='Toggle Theme' onPress={toggleTheme} />

      <FlatList
        data={data?.posts || []}
        keyExtractor={(item) => item.id}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        ListEmptyComponent={<Text>No posts found</Text>}
        renderItem={({ item }) => (
          <PostCard
            id={item.id}
            title={item.title}
            body={item.body}
            onPress={() =>
              nav.navigate("Details", {
                id: item.id,
              })
            }
          />
        )}
      />

      {loading && <ActivityIndicator style={{ marginBottom: 20 }} />}
    </View>
  );
};
