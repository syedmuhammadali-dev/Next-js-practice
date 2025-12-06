// All user related action function are defined here...!

import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { FETCH_ALL_USERS } from "@/redux/reducers/user-reducers/user-reducer";
import { AppDispatch } from "@/redux/store";
import { User } from "@/app/types/user";

interface FirebaseUser extends User {
  password?: string;
}

const fetchAllUsers = () => {
  return async (dispatch: AppDispatch) => {
    const fetchUsersFromFB = await getDocs(collection(db, "Users"));
    // console.log('Users: ' , fetchUsersFromFB);
    const users: FirebaseUser[] = [];
    fetchUsersFromFB.forEach((docSnap) => {
      //   console.log(docSnap.id, " => ", docSnap.data());

      const obj: FirebaseUser = {
        ...(docSnap.data() as FirebaseUser),
        docId: docSnap.id,
      };
      users.push(obj);
    });
    // console.log("Users: ", users);

    // Target user data...!
    const targetUsers: User[] = [...users].map((itemUser) => {
      //   console.log(itemUser);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...rest } = itemUser;
      return rest as User;
    });

    // console.log(targetUsers);
    dispatch(FETCH_ALL_USERS(targetUsers));
  };
};

const deleteUser = (userDocId: string) => {
  return async () => {
    console.log("User doc id: ", userDocId);
    try {
      await deleteDoc(doc(db, "Users", userDocId));
      console.log("User deleted successfully");
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Error deleting user:", error.message);
      }
    }
  };
};

export { fetchAllUsers, deleteUser };
