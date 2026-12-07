import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"; // fetchBaseQuery function gives a preconfigured version of the fetch function

// not a back-end API. this Redux/React-side "API" facilitates interactions with JSON Server. a slice is created automatically
// RTK Query will automatically generate custom hooks from listed endpoints. For example, fetchAlbums will correspond to a hook accessible as albumsApi.useFetchAlbumsQuery()
const albumsApi = createApi({
  reducerPath: "albums",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3005",
  }),
  endpoints(builder) {
    return {
      fetchAlbums: builder.query({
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
export const { useFetchAlbumsQuery } = albumsApi; // destructure and export hook from albumsApi
export { albumsApi };
