"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function TodosPage() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data.message);
  };

  const handleDelete = async (id) => {
    const confirmed = confirm("Are you sure?");
    if (!confirmed) return;

    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    setTodos(todos.filter((t) => t._id !== id));
  };

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold mb-4">All Todos</h1>
      <Link
        href="/todos/add"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add New
      </Link>

      <ul className="mt-5 space-y-3">
        {todos.map((t) => (
          <li key={t._id} className="p-3 border rounded flex justify-between">
            <div>
              <p className="font-bold">{t.title}</p>
              <p className="text-sm text-gray-600">{t.author}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleDelete(t._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>

              <Link
                href={`/todos/edit/${t._id}`}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
