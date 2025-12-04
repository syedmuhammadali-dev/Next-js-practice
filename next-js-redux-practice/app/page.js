//  Home screen

"use client";

import react from "react";
import { useDispatch } from "react-redux";
import updateAuthState from "./redux/actions/auth-action/auth-action";

const Home = () => {
  // Redux hooks...!

  const dispatch = useDispatch();

  const updateUser = () => {
    console.log("call");
    dispatch(updateAuthState());
  };

  return (
    <>
      <h1>Next js with Redux </h1>
      <button onClick={updateUser}>update user</button>
    </>
  );
};

export default Home;
