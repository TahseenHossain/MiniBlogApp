import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ApolloWrapper } from "./src/apollo/client";
import { ThemeProvider } from "./src/context/ThemeContext";
import { PostListScreen } from "./src/screens/PostListScreen";
import { PostDetailsScreen } from "./src/screens/PostDetailsScreen";
import { FavoritesScreen } from "./src/screens/FavoritesScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ApolloWrapper>
      <ThemeProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name='Posts' component={PostListScreen} />
            <Stack.Screen name='Details' component={PostDetailsScreen} />
            <Stack.Screen name='Favorites' component={FavoritesScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </ThemeProvider>
    </ApolloWrapper>
  );
}
