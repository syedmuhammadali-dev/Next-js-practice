// Auth action functions are defined here...!
// signup, login, signout, logout...

import { collection, addDoc } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { setCookie, deleteCookie } from "cookies-next";
import {
  LOGIN_USER,
  LOG_OUT_USER,
} from "@/redux/reducers/auth-reducer/auth-reducer";
import { UserData } from "@/app/types/user";
import { AppDispatch } from "../../store";

// Note: Sign up user...!
const signUpUser = (userData: UserData) => {
  return async () => {
    console.log("User", userData);
    try {
      const createUser = await createUserWithEmailAndPassword(
        auth,
        userData?.email,
        userData?.password
      );
      console.log(createUser);

      //   save user object in redux
      const saveUserData = {
        ...userData,
        uid: createUser?.user?.uid,
      };

      if (createUser) {
        // Note: Saving data in DB...!
        const firebaseDocRef = await addDoc(
          collection(db, "Users"),
          saveUserData
        );
        console.log("Saved data in DB: ", firebaseDocRef);
      }
    } catch (error) {
      console.log("Something wnet wrong while creating user: ", error);
    }
  };
};

// Note: Log in user...!
const logInUser = (userData: UserData) => {
  return async (dispatch: AppDispatch) => {
    console.log("User", userData);

    try {
      const res = await signInWithEmailAndPassword(
        auth,
        userData?.email,
        userData?.password
      );
      console.log("login response", res);

      //   save user object for redux
      const saveUser = {
        email: res?.user?.email,
        uid: res?.user?.uid,
      };

      const userToken = await res?.user?.getIdToken();
      if (userToken) {
        // saving token in cookie
        setCookie("token", userToken);

        // Saving auth user in redux...!
        dispatch(LOGIN_USER(saveUser));

        window.location.reload();
      }
    } catch (error) {
      console.log("Something went wrong while login user: ", error);
    }
  };
};

// Note: Log out user...!
const logOutUser = () => {
  return async (dispatch: AppDispatch) => {
    // Removing user auth from firebase authentication...!
    await signOut(auth);

    // Removing user from redux...!
    dispatch(LOG_OUT_USER());

    // Removing user cookies...!
    deleteCookie("token");

    alert("You have logged out successfully");

    window.location.reload();
  };
};

export { signUpUser, logInUser, logOutUser };
