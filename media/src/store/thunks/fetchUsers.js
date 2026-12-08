import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// "users/fetch" is the base type that describes the request's purpose
const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const apiURL = `${process.env.REACT_APP_API_URL}/users`;

  const response = await axios.get(apiURL);

  await pause(1000); // FOR DEVELOPMENT ONLY, add in a one second pause for testing

  return response.data; // returns array of objects representing users that will be attached automatically to action.payload property
});

// DEVELOPMENT ONLY. pause prevents need for manual throttling of connection during testing
const pause = (duration) => {
  return new Promise((resolve) => {
    setTimeout(resolve, duration);
  });
};

export { fetchUsers }; // request for users will be used to update state
