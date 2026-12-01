"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaPencilAlt, FaUserCircle } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import { emptyUser, type User } from "../../../account/AccountContext";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<User>(emptyUser);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      if (!uid) return;
      const user = await client.findUserById(uid);
      setUser(user);
      setName(`${user.firstName} ${user.lastName}`);
      setEmail(user.email);
      setRole(user.role);
      setEditing(false);
    };
    fetchUser();
  }, [uid]);

  const saveUser = async () => {
    const [firstName, ...rest] = name.trim().split(" ");
    const lastName = rest.join(" ");
    const updatedUser = { ...user, firstName, lastName, email, role };
    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };

  const deleteUser = async (uid: string) => {
    await client.deleteUser(uid);
    onClose();
  };

  if (!uid) return null;
  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm bg-white p-4 shadow">
      <button
        type="button"
        onClick={onClose}
        className="wd-close-details absolute end-2 top-2"
      >
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="me-2 text-4xl text-neutral-500" />
      </div>
      <hr />
      <div className="wd-name mb-2 flex items-center text-lg text-red-700">
        {!editing && (
          <FaPencilAlt
            onClick={() => setEditing(true)}
            className="wd-edit float-end me-2 cursor-pointer"
          />
        )}
        {editing && (
          <FaCheck
            onClick={() => saveUser()}
            className="wd-save float-end me-2 cursor-pointer"
          />
        )}
        {!editing && (
          <div className="wd-name-text" onClick={() => setEditing(true)}>
            {user.firstName} {user.lastName}
          </div>
        )}
        {editing && (
          <input
            className="wd-edit-name w-1/2 rounded border border-neutral-300 px-2 py-1 text-base text-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveUser();
            }}
          />
        )}
      </div>
      <b>Email:</b>{" "}
      <input
        type="email"
        className="wd-edit-email mb-2 rounded border border-neutral-300 px-2 py-1"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <b>Roles:</b>{" "}
      <select
        className="wd-edit-role mb-2 rounded border border-neutral-300 bg-white px-2 py-1"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      <br />
      <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      <br />
      <b>Section:</b> <span className="wd-section">{user.section}</span>
      <br />
      <b>Total Activity:</b>{" "}
      <span className="wd-total-activity">{user.totalActivity}</span>
      <hr />
      <button
        type="button"
        onClick={() => saveUser()}
        className="wd-save-user float-end rounded bg-blue-600 px-3 py-1 text-sm text-white"
      >
        Save
      </button>
      <button
        type="button"
        onClick={() => deleteUser(uid)}
        className="wd-delete float-end me-2 rounded bg-red-600 px-3 py-1 text-sm text-white"
      >
        Delete
      </button>
      <button
        type="button"
        onClick={onClose}
        className="wd-cancel float-end me-2 rounded bg-neutral-200 px-3 py-1 text-sm"
      >
        Cancel
      </button>
    </div>
  );
}
