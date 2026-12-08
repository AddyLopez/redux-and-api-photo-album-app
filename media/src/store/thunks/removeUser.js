import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// user argument will have name and id properties
const removeUser = createAsyncThunk("users/remove", async (user) => {
  const apiURL = `${process.env.REACT_APP_API_URL}/users/${user.id}`;
  console.log(apiURL);
  await axios.delete(apiURL);

  // Returning response.data would make action.payload an empty object. To correctly update the slice, return the user object (that was removed), instead
  return user;
});

export { removeUser };
