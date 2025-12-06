// Main reducer file...!

/* This code snippet is a TypeScript file that serves as the main reducer file in a Redux application.
Here's a breakdown of what it does: */

import { combineReducers } from "redux";
import authReducer from "./auth-reducer/auth-reducer";
import userReducer from "./user-reducers/user-reducer";

const rootReducer = combineReducers({
  authStates: authReducer,
  userStates: userReducer,
});

export default rootReducer;
