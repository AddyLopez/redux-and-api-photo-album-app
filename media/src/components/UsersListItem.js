import { GoTrashcan } from "react-icons/go";
import { removeUser } from "../store";
import { useThunk } from "../hooks/useThunk";
import Button from "./Button";
import ExpandablePanel from "./ExpandablePanel";
import AlbumsList from "./AlbumsList";

const UsersListItem = ({ user }) => {
  const [doRemoveUser, isLoadingUser, removeUserError] = useThunk(removeUser);

  const handleClick = () => {
    doRemoveUser(user); // doRemoveUser thunk expects user argument, or it will malfunction
  };

  const header = (
    <>
      <Button
        loading={isLoadingUser}
        onClick={handleClick}
        className="mr-3 cursor-pointer"
      >
        <GoTrashcan></GoTrashcan>
      </Button>
      {removeUserError && <div>Error deleting user. </div>}
      {user.name}
    </>
  );

  return (
    <ExpandablePanel header={header}>
      <AlbumsList user={user} />
    </ExpandablePanel>
  );
};

export default UsersListItem;
