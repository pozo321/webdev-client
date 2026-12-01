"use client";
import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import * as client from "../client";
import type { Todo } from "../client";

export default function Lab6Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const fetchTodos = async () => {
    const todos = await client.findAllTodos();
    setTodos(todos);
  };
  const createTodo = async () => {
    await client.createTodo({ title });
    await fetchTodos();
  };
  const toggleTodo = async (todo: Todo) => {
    await client.updateTodo({ ...todo, completed: !todo.completed });
    await fetchTodos();
  };
  const deleteTodo = async (todo: Todo) => {
    await client.deleteTodo(todo);
    await fetchTodos();
  };
  useEffect(() => {
    client.findAllTodos().then(setTodos);
  }, []);
  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <input value={title} id="wd-lab6-todo-title"
        onChange={(e) => setTitle(e.target.value)}
        className="mr-2 rounded border px-2 py-1" />
      <button onClick={createTodo} id="wd-lab6-create-todo"
        className="rounded bg-green-600 px-3 py-1 text-white">
        Add todo
      </button>
      <ul className="mt-2">
        {todos.map((todo) => (
          <li key={todo._id} className="mb-1">
            <input type="checkbox" checked={todo.completed}
              onChange={() => toggleTodo(todo)} className="mr-2" />
            <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
              {todo.title}
            </span>
            <FaTrash onClick={() => deleteTodo(todo)}
              className="ml-3 inline cursor-pointer text-red-600" />
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
