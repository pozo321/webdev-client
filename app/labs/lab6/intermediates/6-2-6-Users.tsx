"use client";
import { useEffect, useState } from "react";
import * as client from "../client";
import type { User } from "../client";

export default function Lab6Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const filterByRole = async (selectedRole: string) => {
    setRole(selectedRole);
    if (selectedRole) {
      setUsers(await client.findUsersByRole(selectedRole));
    } else {
      setUsers(await client.findAllUsers());
    }
  };
  useEffect(() => {
    client.findAllUsers().then(setUsers);
  }, []);
  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <select value={role} onChange={(e) => filterByRole(e.target.value)}
        id="wd-lab6-users-role" className="mb-2 rounded border px-2 py-1">
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      <table className="w-full text-left">
        <thead>
          <tr><th>Name</th><th>Username</th><th>Role</th><th>Email</th></tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.firstName} {user.lastName}</td>
              <td>{user.username}</td>
              <td>{user.role}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr />
    </div>
  );
}
