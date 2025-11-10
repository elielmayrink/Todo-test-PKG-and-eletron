"use client";
import { useState } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: newTodo.trim(),
          completed: false,
        },
      ]);
      setNewTodo("");
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8 px-4 dark:from-gray-900 dark:to-gray-800">
      <div className="mx-auto max-w-md">
        <div className="rounded-xl bg-white p-8 shadow-lg dark:bg-gray-800">
          <h1 className="mb-6 text-center text-3xl font-bold text-gray-800 dark:text-white">
            Minhas Tarefas
          </h1>

          <form onSubmit={addTodo} className="mb-6 flex gap-2">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Adicionar nova tarefa..."
              className="flex-1 rounded-lg border border-gray-200 px-4 py-2 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-purple-500"
            />
            <button
              type="submit"
              className="rounded-lg bg-purple-500 px-4 py-2 font-semibold text-white transition-colors hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-200 dark:hover:bg-purple-700"
            >
              Adicionar
            </button>
          </form>

          <div className="space-y-3">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50 p-4 transition-all hover:shadow dark:border-gray-700 dark:bg-gray-700"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="h-5 w-5 rounded border-gray-300 text-purple-500 focus:ring-purple-200 dark:border-gray-600 dark:focus:ring-purple-500"
                />
                <span
                  className={`flex-1 text-gray-800 dark:text-gray-200 ${
                    todo.completed
                      ? "text-gray-400 line-through dark:text-gray-500"
                      : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>
            ))}

            {todos.length === 0 && (
              <p className="text-center text-gray-500 dark:text-gray-400">
                Nenhuma tarefa adicionada ainda
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
