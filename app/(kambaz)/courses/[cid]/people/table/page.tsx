"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import PeopleTable from "../Table";
import * as coursesClient from "../../../client";
import { type User } from "../../../../account/AccountContext";

export default function People() {
  const { cid } = useParams();
  const [users, setUsers] = useState<User[]>([]);
  const fetchUsers = async () => {
    const users = await coursesClient.findUsersForCourse(String(cid));
    setUsers(users);
  };
  useEffect(() => {
    const loadUsers = async () => {
      const users = await coursesClient.findUsersForCourse(String(cid));
      setUsers(users);
    };
    loadUsers();
  }, [cid]);
  return <PeopleTable users={users} fetchUsers={fetchUsers} />;
}
