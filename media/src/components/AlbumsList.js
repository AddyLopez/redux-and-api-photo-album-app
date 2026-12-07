import { useFetchAlbumsQuery } from "../store";

const AlbumsList = ({ user }) => {
  const { data, error, isLoading } = useFetchAlbumsQuery(user);

  console.log(data, error, isLoading);

  return <section>Albums for {user.name}</section>;
};

export default AlbumsList;
