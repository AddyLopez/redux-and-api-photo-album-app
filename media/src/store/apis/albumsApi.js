import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"; // fetchBaseQuery function gives a preconfigured version of the fetch function
import { faker } from "@faker-js/faker"; // to generate fake data

// FOR TESTING IN DEVELOPMENT ONLY
const pause = (duration) => {
  return new Promise((resolve) => {
    setTimeout(resolve, duration);
  });
};

// not a back-end API. this Redux/React-side "API" facilitates interactions with JSON Server. a slice and middleware are created automatically
// RTK Query will automatically generate custom hooks from listed endpoints. For example, fetchAlbums will correspond to a hook accessible as albumsApi.useFetchAlbumsQuery()
// RTK Query tags system enables refetching of data with same arguments otherwise prevented by default request de-duplication.
const albumsApi = createApi({
  reducerPath: "albums",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_API_URL,
    fetchFn: async (...args) => {
      // REMOVE IN PRODUCTION
      await pause(1000);
      return fetch(...args);
    },
  }),
  endpoints(builder) {
    return {
      removeAlbum: builder.mutation({
        invalidatesTags: (result, error, album) => {
          return [{ type: "Album", id: album.id }];
        },
        query: (album) => {
          return {
            url: `/albums/${album.id}`,
            method: "DELETE",
          };
        },
      }),
      addAlbum: builder.mutation({
        invalidatesTags: (result, error, user) => {
          return [{ type: "UsersAlbums", id: user.id }];
        },
        query: (user) => {
          return {
            url: "./albums",
            method: "POST",
            body: {
              userId: user.id,
              title: faker.commerce.productName(),
            },
          };
        },
      }),
      fetchAlbums: builder.query({
        providesTags: (result, error, user) => {
          const tags = result.map((album) => {
            return { type: "Album", id: album.id };
          });
          tags.push({ type: "UsersAlbums", id: user.id });
          return tags;
        },
        query: (user) => {
          return {
            url: "/albums",
            params: {
              userId: user.id,
            },
            method: "GET",
          };
        },
      }),
    };
  },
});
export const {
  useFetchAlbumsQuery,
  useAddAlbumMutation,
  useRemoveAlbumMutation,
} = albumsApi; // destructure and export hooks from albumsApi
export { albumsApi };
