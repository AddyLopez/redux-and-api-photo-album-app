import { useFetchAlbumsQuery, useAddAlbumMutation } from "../store";
import SkeletonLoader from "./SkeletonLoader";
import ExpandablePanel from "./ExpandablePanel";
import Button from "./Button";

const AlbumsList = ({ user }) => {
  const { data, error, isLoading } = useFetchAlbumsQuery(user); // query hook runs immediately when component is first rendered
  const [addAlbum, results] = useAddAlbumMutation(); // mutation hook provides a function to run when changing some data

  const handleAddAlbum = () => {
    addAlbum(user); // argument here shows up as third argument to invalidatesTags in albumsApi.js endpoint
  };

  let content;
  if (isLoading) {
    content = <SkeletonLoader className="h-10 w-full" times={3} />;
  } else if (error) {
    content = <div>Error loading albums.</div>;
  } else {
    content = data.map((album) => {
      const header = <div>{album.title}</div>;

      return (
        <ExpandablePanel key={album.id} header={header}>
          List of photos in the album.
        </ExpandablePanel>
      );
    });
  }

  return (
    <section>
      <div className="m-2 flex flex-row items-center justify-between">
        <h3 className="text-lg font-bold">Albums for {user.name}</h3>
        <Button onClick={handleAddAlbum} loading={results.isLoading}>
          + Add Album
        </Button>
      </div>
      <div>{content}</div>
    </section>
  );
};

export default AlbumsList;
