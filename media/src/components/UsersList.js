import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchUsers } from "../store";

const UsersList = () => {
  const dispatch = useDispatch();

  // listing dispatch in the dependency array is not necessary but resolves an error from ESLint
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return <h3>Users List</h3>;
};

export default UsersList;
