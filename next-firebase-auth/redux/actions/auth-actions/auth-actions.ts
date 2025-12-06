// Auth action functions are defined here...!

/**
 * The above TypeScript code defines functions for signing up and logging in users using Firebase
 * authentication and saving user data to Firestore.
 * @param {UserData} userData - The `userData` parameter in the `signupUser` and `logInUser` functions
 * is an object that contains the following properties:
 * @returns The code snippet is exporting two functions: `signupUser` and `logInUser`. Both functions
 * are returning an async function that handles user authentication operations using Firebase Auth and
 * Firestore.
 */

import { collection, addDoc } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "@/lib/firebase";

interface UserData {
  name?: string;
  email: string;
  password: string;
}

// Note: Sign up user...!
const signUpUser = (userData: UserData) => {
  return async () => {
    console.log("User: ", userData);

    try {
      const createUser = await createUserWithEmailAndPassword(
        auth,
        userData.email,
        userData.password
      );
      console.log(createUser);

      const saveUserData = {
        ...userData,
        uid: createUser?.user?.uid,
      };

      if (createUser) {
        // Note: Saving data in DB...!
        const firebaseDocRfef = await addDoc(
          collection(db, "Users"),
          saveUserData
        );
        console.log("Save data in DB: ", firebaseDocRfef);
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        //instanceof check karta hai error sahi javascript error object hai ya nhi
        console.log(
          "Something went wrong while creating user: ",
          error.message
        );
      } else {
        console.log("An unexpected error occurred during signup: ", error);
      }
    }
  };
};

// Note: Log in user...!
const logInUser = (userdata: UserData) => {
  return async () => {
    console.log("User: ", userdata);

    try {
      const res = await signInWithEmailAndPassword(
        auth,
        userdata.email,
        userdata.password
      );
      console.log("Login response: ", res);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.log(
          "Something went wrong while logging in user: ",
          error.message
        );
      } else {
        console.log("An unexpected error occurred during login: ", error);
      }
    }
  };
};

export { signUpUser, logInUser };
