import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, addUser } from "../store";
import Button from "./Button";
import SkeletonLoader from "./SkeletonLoader";

// custom hook
const useThunk = (thunk) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();

  // useCallback is necessary for creating a stable identify for runThunk so that the useEffect in UsersList will not run over and over again.
  const runThunk = useCallback(() => {
    setIsLoading(true);
    // dispatch returns a Promise but behaves unconventionally by running the then function internally whether request is fulfilled or rejected. Unwrap enables conventional then/catch setup of the Promise
    dispatch(thunk())
      .unwrap()
      .catch((error) => setError(error))
      .finally(() => setIsLoading(false)); // code in the finally function block will run whether the request succeeds or fails
  }, [dispatch, thunk]);

  return [runThunk, isLoading, error];
};

const UsersList = () => {
  const [doFetchUsers, isLoadingUsers, loadingUsersError] =
    useThunk(fetchUsers); // doFetchUsers is named to prevent a naming collision or confusion with fetchUsers
  const [isCreatingUser, setIsCreatingUser] = useState(false);
  const [creatingUserError, setCreatingUserError] = useState(null);

  const dispatch = useDispatch();
  const { data } = useSelector((state) => {
    return state.users;
  });

  // listing doFetchUsers in the dependency array is not necessary but resolves an error from ESLint
  useEffect(() => {
    doFetchUsers();
  }, [doFetchUsers]);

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
