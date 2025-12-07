import React from "react";
import { View, Text, Button, ActivityIndicator } from "react-native";
import { useRoute } from "@react-navigation/native";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_POST, LIKE_POST } from "../queries/posts";
import { useThemeCtx } from "../context/ThemeContext";

export const PostDetailsScreen = () => {
  const route = useRoute<any>();
  const { id } = route.params;

  const { theme } = useThemeCtx();

  const { data, loading, error } = useQuery(GET_POST, { variables: { id } });

  const [likePost] = useMutation(LIKE_POST, {
    variables: { id },
    optimisticResponse: { likePost: true },
    onCompleted: () => console.log("Liked!"),
  });

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>Error loading post</Text>;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text
        style={{ fontSize: 26, color: theme === "light" ? "#000" : "#fff" }}
      >
        {data.post.title}
      </Text>

      <Text
        style={{
          marginTop: 12,
          fontSize: 18,
          color: theme === "light" ? "#555" : "#ccc",
        }}
      >
        {data.post.body}
      </Text>

      <Button title='Like Post' onPress={() => likePost()} />
    </View>
  );
};
