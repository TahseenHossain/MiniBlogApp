export const mocks = {
  Query: {
    posts: (_: any, { page = 1, limit = 10 }) => {
      const start = (page - 1) * limit;
      const end = start + limit;

      return Array.from({ length: limit }).map((_, i) => ({
        id: `post-${start + i + 1}`,
        title: `Post ${start + i + 1}`,
        body: "Lorem ipsum dolor sit amet consectetur.",
      }));
    },

    post: (_: any, { id }: { id: string }) => ({
      id,
      title: `Post ${id}`,
      body: "Full post body for the selected post.",
    }),
  },

  Mutation: {
    likePost: () => true,
  },
};
