// user reducer slices are defined here...!

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userList: [],
};

const userSlice = createSlice({
  name: "user",
  initialState: initialState,
  reducers: {
    FETCH_ALL_USERS: (state, action) => {
      console.log(action.payload);
      state.userList = action.payload;
    },
  },
});

export default userSlice.reducer;
export const { FETCH_ALL_USERS } = userSlice.actions;
