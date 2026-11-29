import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// "users/fetch" is the base type that describes the request's purpose
const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const response = await axios.get("http://localhost:3005/users");

  return response.data; // returns array of objects representing users that will be attached automatically to action.payload property
});

export { fetchUsers }; // request for users will be used to update state
