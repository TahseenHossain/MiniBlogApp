import { useQuery } from "@apollo/client/react";
import { GET_POSTS } from "../queries/posts";

export const usePagination = () => {
  const { data, loading, error, fetchMore } = useQuery(GET_POSTS, {
    variables: { page: 1, limit: 10 },
  });

  const loadMore = () => {
    if (!loading) {
      fetchMore({
        variables: {
          page: Math.floor((data?.posts.length || 0) / 10) + 1,
          limit: 10,
        },
      });
    }
  };

  return { data, loading, error, loadMore };
};
