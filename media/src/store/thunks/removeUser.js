import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// user argument will have name and id properties
const removeUser = createAsyncThunk("users/remove", async (user) => {
  await axios.delete(`http://localhost:3005/users/${user.id}`);

  // Returning response.data would make action.payload an empty object. To correctly update the slice, return the user object (that was removed), instead
  return user;
});

export { removeUser };
