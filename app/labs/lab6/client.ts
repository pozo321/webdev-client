import axios from "axios";
import { httpServer } from "@/app/lib/httpServer";

const HTTP_SERVER = httpServer();

export type Todo = {
  _id: string;
  title: string;
  completed: boolean;
};

export type User = {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: string;
};

export type Status = {
  connected: boolean;
  database: string | null;
};

export const fetchStatus = async (): Promise<Status> => {
  const response = await axios.get(`${HTTP_SERVER}/lab6/status`);
  return response.data;
};

const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

export const findAllTodos = async (): Promise<Todo[]> => {
  const response = await axios.get(TODOS_API);
  return response.data;
};

export const createTodo = async (todo: { title: string; completed?: boolean }) => {
  const response = await axios.post(TODOS_API, todo);
  return response.data;
};

export const updateTodo = async (todo: Todo) => {
  const response = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return response.data;
};

export const deleteTodo = async (todo: Todo) => {
  const response = await axios.delete(`${TODOS_API}/${todo._id}`);
  return response.data;
};

const USERS_API = `${HTTP_SERVER}/api/users`;

export const findAllUsers = async (): Promise<User[]> => {
  const response = await axios.get(USERS_API);
  return response.data;
};

export const findUsersByRole = async (role: string): Promise<User[]> => {
  const response = await axios.get(`${USERS_API}?role=${role}`);
  return response.data;
};
