import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, addUser } from "../store";
import Button from "./Button";
import SkeletonLoader from "./SkeletonLoader";

const UsersList = () => {
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [loadingUsersError, setLoadingUsersError] = useState(null);
  const [isCreatingUser, setIsCreatingUser] = useState(false);
  const [creatingUserError, setCreatingUserError] = useState(null);

  const dispatch = useDispatch();
  const { data } = useSelector((state) => {
    return state.users;
  });

  // listing dispatch in the dependency array is not necessary but resolves an error from ESLint
  useEffect(() => {
    setIsLoadingUsers(true);
    // dispatch returns a Promise but behaves unconventionally by running the then function internally whether request is fulfilled or rejected. Unwrap enables conventional then/catch setup of the Promise
    dispatch(fetchUsers())
      .unwrap()
      .catch((error) => {
        setLoadingUsersError(error);
      })
      .finally(() => {
        setIsLoadingUsers(false); // this code will run whether the request succeeds or fails
      });
  }, [dispatch]);

  const handleUserAdd = () => {
    setIsCreatingUser(true);
    dispatch(addUser())
      .unwrap()
      .catch((error) => {
        setCreatingUserError(error);
      })
      .finally(() => {
        setIsCreatingUser(false);
      });
  };

  if (isLoadingUsers) {
    return <SkeletonLoader times={6} className="h-10 w-full" />;
  }

  if (loadingUsersError) {
    return <div>Error fetching data...</div>;
  }

  const renderedUsers = data.map((user) => {
    return (
      <div key={user.id} className="mb-2 border rounded">
        <div className="flex p-2 justify-between items-center cursor-pointer">
          {user.name}
        </div>
      </div>
    );
  });

  return (
    <section>
      <div className="flex flex-row justify-betwee m-3">
        <h1 className="m-2 text-xl">Users</h1>
        {isCreatingUser ? (
          "Creating User..."
        ) : (
          <Button onClick={handleUserAdd}>+ Add User</Button>
        )}
        {creatingUserError && "Error creating user..."}
      </div>
      {renderedUsers}
    </section>
  );
};

export default UsersList;
