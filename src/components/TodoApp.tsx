"use client";

import { useState, useEffect } from "react";
import type { Todo, Priority, Category } from "@/types/todo";
import { priorityLabels, categoryLabels } from "@/types/todo";
import TodoItem from "./TodoItem";
import ProgressRing from "./ProgressRing";

const STORAGE_KEY = "todo-app-tasks";

function loadTodos(): Todo[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [mounted, setMounted] = useState(false);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [category, setCategory] = useState<Category>("work");
  const [deadline, setDeadline] = useState("");
  const [filterPriority, setFilterPriority] = useState<Priority | "all">("all");
  const [filterCategory, setFilterCategory] = useState<Category | "all">("all");

  useEffect(() => {
    setTodos(loadTodos());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
  }, [todos, mounted]);

  const addTodo = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
      priority,
      category,
      deadline: deadline || null,
      createdAt: new Date().toISOString(),
    };
    setTodos((prev) => [newTodo, ...prev]);
    setText("");
    setDeadline("");
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTodos = todos.filter((t) => {
    if (filterPriority !== "all" && t.priority !== filterPriority) return false;
    if (filterCategory !== "all" && t.category !== filterCategory) return false;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;
  const percentage = todos.length === 0 ? 0 : (completedCount / todos.length) * 100;

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-green-300 border-t-green-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-green-800 tracking-tight">
            ToDo
          </h1>
          <p className="text-green-600 mt-1 text-sm">タスクを管理しましょう</p>
        </div>

        {/* Progress */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-green-100 shadow-sm animate-fade-in">
          <ProgressRing percentage={percentage} total={todos.length} completed={completedCount} />
        </div>

        {/* Add Form */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-green-100 shadow-sm animate-fade-in">
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              placeholder="新しいタスクを入力..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-green-200 bg-white/80 text-green-900 placeholder-green-400 text-sm
                focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all"
            />
            <button
              onClick={addTodo}
              disabled={!text.trim()}
              className="px-5 py-2.5 bg-green-600 text-white rounded-xl text-sm font-semibold
                hover:bg-green-700 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed
                transition-all duration-200 shadow-sm hover:shadow-md"
            >
              追加
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="px-3 py-1.5 rounded-lg border border-green-200 bg-white/80 text-sm text-green-800
                focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
            >
              {(Object.entries(priorityLabels) as [Priority, string][]).map(([val, label]) => (
                <option key={val} value={val}>
                  優先度: {label}
                </option>
              ))}
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="px-3 py-1.5 rounded-lg border border-green-200 bg-white/80 text-sm text-green-800
                focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
            >
              {(Object.entries(categoryLabels) as [Category, string][]).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-green-200 bg-white/80 text-sm text-green-800
                focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
            />
          </div>
        </div>

        {/* Filters */}
        {todos.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4 animate-fade-in">
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value as Priority | "all")}
              className="px-3 py-1.5 rounded-lg border border-green-200 bg-white/70 text-sm text-green-800
                focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
            >
              <option value="all">全ての優先度</option>
              {(Object.entries(priorityLabels) as [Priority, string][]).map(([val, label]) => (
                <option key={val} value={val}>
                  優先度: {label}
                </option>
              ))}
            </select>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value as Category | "all")}
              className="px-3 py-1.5 rounded-lg border border-green-200 bg-white/70 text-sm text-green-800
                focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
            >
              <option value="all">全てのカテゴリ</option>
              {(Object.entries(categoryLabels) as [Category, string][]).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>

            {(filterPriority !== "all" || filterCategory !== "all") && (
              <button
                onClick={() => {
                  setFilterPriority("all");
                  setFilterCategory("all");
                }}
                className="px-3 py-1.5 rounded-lg text-sm text-green-600 hover:text-green-800 hover:bg-green-100 transition-all"
              >
                フィルター解除
              </button>
            )}
          </div>
        )}

        {/* Todo List */}
        <div className="space-y-2">
          {filteredTodos.length === 0 && todos.length > 0 && (
            <div className="text-center py-8 text-green-500 text-sm animate-fade-in">
              条件に一致するタスクがありません
            </div>
          )}
          {filteredTodos.length === 0 && todos.length === 0 && (
            <div className="text-center py-12 text-green-400 text-sm animate-fade-in">
              <p className="text-4xl mb-3">+</p>
              <p>タスクを追加してみましょう</p>
            </div>
          )}
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-xs text-green-400">
          ToDo App &mdash; Next.js
        </div>
      </div>
    </div>
  );
}
