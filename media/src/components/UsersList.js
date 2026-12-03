import { useEffect } from "react";
import { useSelector } from "react-redux";
import { fetchUsers, addUser } from "../store";
import { useThunk } from "../hooks/useThunk"; // custom hook
import Button from "./Button";
import SkeletonLoader from "./SkeletonLoader";

const UsersList = () => {
  const [doFetchUsers, isLoadingUsers, loadingUsersError] =
    useThunk(fetchUsers); // doFetchUsers is named to prevent a naming collision or confusion with fetchUsers
  const [doCreateUser, isCreatingUser, creatingUserError] = useThunk(addUser); // doCreateUser is named to prevent a naming collision or confusion with addUser

  const { data } = useSelector((state) => {
    return state.users;
  });

  // listing doFetchUsers in the dependency array is not necessary but resolves an error from ESLint
  useEffect(() => {
    doFetchUsers();
  }, [doFetchUsers]);

  const handleUserAdd = () => {
    doCreateUser();
  };

  let content;
  if (isLoadingUsers) {
    content = <SkeletonLoader times={6} className="h-10 w-full" />;
  } else if (loadingUsersError) {
    content = <div>Error fetching data...</div>;
  } else {
    content = data.map((user) => {
      return (
        <div key={user.id} className="mb-2 border rounded">
          <div className="flex p-2 justify-between items-center cursor-pointer">
            {user.name}
          </div>
        </div>
      );
    });
  }

  return (
    <section>
      <div className="flex flex-row justify-between items-center m-3">
        <h1 className="m-2 text-xl">Users</h1>
        <Button loading={isCreatingUser} onClick={handleUserAdd}>
          + Add User
        </Button>
        {creatingUserError && "Error creating user..."}
      </div>
      {content}
    </section>
  );
};

export default UsersList;
