//  Auth reducer action function is defined here...!

import { UPDATE_AUTH_STATE } from "../../reducers/auth-reducers/auth-reducers";

const updateAuthState = () => {
  return (dispatch) => {
    console.log("Auth action is working...!");
    dispatch(UPDATE_AUTH_STATE());
  };
};

export default updateAuthState;
