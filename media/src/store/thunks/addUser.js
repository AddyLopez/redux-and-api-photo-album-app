import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { faker } from "@faker-js/faker"; // library to generate fake data

const addUser = createAsyncThunk("users/add", async () => {
  const apiURL = `${process.env.REACT_APP_API_URL}/users`;

  const response = await axios.post(apiURL, {
    name: faker.name.fullName(),
  });

  return response.data; // action.payload is an object with name and id properties. JSON Server automatically generates the id
});

export { addUser };
