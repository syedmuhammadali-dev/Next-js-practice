"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  fetchAllUsers,
  deleteUser,
} from "@/redux/actions/user-actions/user-action";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { User } from "@/app/types/user";

const Users = () => {
  const [loader, setLoader] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const getAllUsers = useSelector((reduxData: RootState) => {
    return (reduxData as { userStates: { usersList: User[] } }).userStates?.usersList;
  });
  //   console.log(getAllUsers);

  useEffect(() => {
    const loadUsers = async () => {
      setLoader(true);
      try {
        await dispatch(fetchAllUsers());
      } finally {
        setLoader(false);
      }
    };
    loadUsers();
  }, [dispatch]);

  //   Handle delete user...!
  const handleDel = useCallback(
    async (user: User) => {
      if (user) {
        console.log("User: ", user);
        try {
          await dispatch(deleteUser(user?.docId || ""));
          alert("User deleted");
          await dispatch(fetchAllUsers());
        } catch (error) {
          console.error("Error deleting user:", error);
        }
      }
    },
    [dispatch]
  );

  return (
    <div>
      <h1> Users List </h1>

      {loader && <h1> Loading... </h1>}

      <ul>
        {getAllUsers?.map((user: User) => {
          return (
            <li key={user?.uid}>
              {user?.name}
              <button onClick={() => handleDel(user)}> Delete </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Users;
