import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// user argument will have name and id properties
const removeUser = createAsyncThunk("users/remove", async (user) => {
  const response = await axios.delete(`http://localhost:3005/users/${user.id}`);

  // FIX THIS!!
  return response.data;
});

export { removeUser };
