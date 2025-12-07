import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
  makeVar,
} from "@apollo/client";
import React from "react";
import { mocks } from "./mocks";
export const favoritePostsVar = makeVar<string[]>([]);

import { SchemaLink } from "@apollo/client/link/schema";
import { makeExecutableSchema } from "@graphql-tools/schema";

const typeDefs = `
  type Post {
    id: ID!
    title: String!
    body: String!
  }

  type Query {
    posts(page: Int, limit: Int): [Post!]!
    post(id: ID!): Post
  }

  type Mutation {
    likePost(id: ID!): Boolean
  }
`;

const schema = makeExecutableSchema({ typeDefs, resolvers: mocks });

export const client = new ApolloClient({
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          posts: {
            keyArgs: false,
            merge(existing = [], incoming) {
              return [...existing, ...incoming];
            },
          },
        },
      },
    },
  }),
  link: new SchemaLink({ schema }),
});

export const ApolloWrapper = ({ children }: { children: React.ReactNode }) => (
  <ApolloProvider client={client}>{children}</ApolloProvider>
);
