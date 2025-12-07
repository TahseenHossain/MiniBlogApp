import { gql } from "@apollo/client";

export const GET_POSTS = gql`
  query Posts($page: Int, $limit: Int) {
    posts(page: $page, limit: $limit) {
      id
      title
      body
    }
  }
`;

export const GET_POST = gql`
  query Post($id: ID!) {
    post(id: $id) {
      id
      title
      body
    }
  }
`;

export const LIKE_POST = gql`
  mutation LikePost($id: ID!) {
    likePost(id: $id)
  }
`;
