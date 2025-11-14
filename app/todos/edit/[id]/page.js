"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditPage() {
  const router = useRouter();
  const params = useParams(); // دلوقتي params.id موجود
  const [todo, setTodo] = useState({ title: "", author: "" });

  useEffect(() => {
    if (!params.id) return;

    async function fetchTodo() {
      const res = await fetch(`/api/todos/${params.id}`);
      const data = await res.json();

      if (!data.todo) {
        alert("Todo not found");
        router.push("/todos");
        return;
      }

      setTodo({ title: data.todo.title, author: data.todo.author });
    }

    fetchTodo();
  }, [params.id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!params.id) return;

    const res = await fetch(`/api/todos/${params.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo),
    });

    if (!res.ok) {
      alert("Failed to update todo");
      return;
    }

    router.push("/todos");
  };

  return (
    <form onSubmit={handleUpdate} className="max-w-sm mx-auto mt-5">
      <div className="mb-5">
        <label
          htmlFor="title"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          Title
        </label>
        <input
          type="text"
          id="title"
          value={todo.title}
          onChange={(e) => setTodo({ ...todo, title: e.target.value })}
          className="bg-gray-50 border border-gray-300 rounded-lg block w-full p-2.5"
          required
        />
      </div>

      <div className="mb-5">
        <label
          htmlFor="author"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          Author
        </label>
        <input
          type="text"
          id="author"
          value={todo.author}
          onChange={(e) => setTodo({ ...todo, author: e.target.value })}
          className="bg-gray-50 border border-gray-300 rounded-lg block w-full p-2.5"
          required
        />
      </div>

      <button
        type="submit"
        className="bg-yellow-500 text-white px-5 py-2.5 rounded-lg"
      >
        Update
      </button>
    </form>
  );
}
