import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// not a back-end API. this Redux/React-side "API" facilitates interactions with JSON Server. a slice and middleware are created automatically
// RTK Query will automatically generate custom hooks from listed endpoints. For example, removePhoto will correspond to a hook accessible as albumsApi.useRemovePhotoMutation()
// Picsum is used to generate a url path to a random image (150 px by 150 px) hosted online
const photosApi = createApi({
  reducerPath: "photos",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_API_URL,
  }),
  endpoints(builder) {
    return {
      removePhoto: builder.mutation({
        invalidatesTags: (result, error, photo) => {
          return [{ type: "Photo", id: photo.id }];
        },
        query: (photo) => {
          return {
            url: `/photos/${photo.id}`,
            method: "DELETE",
          };
        },
      }),
      addPhoto: builder.mutation({
        invalidatesTags: (result, error, album) => {
          return [{ type: "AlbumPhoto", id: album.id }];
        },
        query: (album) => {
          return {
            url: "/photos",
            method: "POST",
            body: {
              albumId: album.id,
              url: `https://picsum.photos/seed/${Math.random()}/150/150`,
            },
          };
        },
      }),
      fetchPhotos: builder.query({
        providesTags: (result, error, album) => {
          const tags = result.map((photo) => {
            return { type: "Photo", id: photo.id };
          });
          tags.push({ type: "AlbumPhoto", id: album.id });
          return tags;
        },
        query: (album) => {
          return {
            url: "/photos",
            params: {
              albumId: album.id,
            },
            method: "GET",
          };
        },
      }),
    };
  },
});

export const {
  useFetchPhotosQuery,
  useAddPhotoMutation,
  useRemovePhotoMutation,
} = photosApi; // destructure and export hooks from albumsApi
export { photosApi }; // exported to connect it to Redux store
