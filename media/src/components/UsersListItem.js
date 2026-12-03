import { GoTrashcan } from "react-icons/go";
import { removeUser } from "../store";
import { useThunk } from "../hooks/useThunk";
import Button from "./Button";

const UsersListItem = ({ user }) => {
  const [doRemoveUser, isLoadingUser, removeUserError] = useThunk(removeUser);

  const handleClick = () => {
    doRemoveUser(user); // doRemoveUser thunk expects user argument, or it will malfunction
  };

  return (
    <div className="mb-2 border rounded">
      <div className="flex p-2 justify-between items-center cursor-pointer">
        <div className="flex flex-row items-center justify-between">
          <Button
            loading={isLoadingUser}
            onClick={handleClick}
            className="mr-3"
          >
            <GoTrashcan className="cursor-pointer"></GoTrashcan>
          </Button>
          {removeUserError && <div>Error deleting user. </div>}
          {user.name}
        </div>
      </div>
    </div>
  );
};

export default UsersListItem;
