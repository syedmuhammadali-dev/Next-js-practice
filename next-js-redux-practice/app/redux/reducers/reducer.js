//  Main reducer file...!

import { combineReducers } from "redux";
import authReducer from "./auth-reducers/auth-reducers";

const rootReducers = combineReducers({
  authStates: authReducer,
});

export default rootReducers;
