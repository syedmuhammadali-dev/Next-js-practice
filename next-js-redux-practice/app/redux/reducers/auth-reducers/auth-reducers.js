//  auth reducer slices are defined here...!

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: null,
  userList: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    UPDATE_AUTH_STATE: (state, action) => {
      console.log("Auth reducer is hitting");
      state.isAuthenticated = true; // Example: Update state to indicate user is authenticated
    },
  },
});

export const { UPDATE_AUTH_STATE } = authSlice.actions;
export default authSlice.reducer;
