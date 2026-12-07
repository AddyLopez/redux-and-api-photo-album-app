import { useFetchAlbumsQuery } from "../store";
import SkeletonLoader from "./SkeletonLoader";
import ExpandablePanel from "./ExpandablePanel";
import Button from "./Button";

const AlbumsList = ({ user }) => {
  const { data, error, isLoading } = useFetchAlbumsQuery(user);

  let content;
  if (isLoading) {
    content = <SkeletonLoader times={3} />;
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
      <div>Albums for {user.name}</div>
      <div>{content}</div>
    </section>
  );
};

export default AlbumsList;
