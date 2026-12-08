import { useFetchPhotosQuery, useAddPhotoMutation } from "../store";
import Button from "./Button";

const PhotosList = ({ album }) => {
  useFetchPhotosQuery(album);
  const [addPhoto, addPhotoResults] = useAddPhotoMutation();

  const handleAddPhoto = () => {
    addPhoto(album);
  };

  return (
    <section>
      <div className="m-2 flex flex-row items-center justify-between">
        <h3 className="text-lg font-bold">Photos In {album.title}</h3>
        <Button
          loading={addPhotoResults.isLoading}
          onClick={handleAddPhoto}
          className="cursor-pointer"
        >
          + Add Photo
        </Button>
      </div>
    </section>
  );
};

export default PhotosList;
