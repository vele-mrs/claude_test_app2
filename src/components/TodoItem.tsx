"use client";

import { useState } from "react";
import type { Todo } from "@/types/todo";
import { priorityLabels, categoryLabels, priorityColors, categoryColors } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const [removing, setRemoving] = useState(false);
  const [bouncing, setBouncing] = useState(false);

  const handleToggle = () => {
    if (!todo.completed) {
      setBouncing(true);
      setTimeout(() => setBouncing(false), 400);
    }
    onToggle(todo.id);
  };

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(todo.id), 300);
  };

  const isOverdue =
    todo.deadline && !todo.completed && new Date(todo.deadline) < new Date(new Date().toDateString());

  return (
    <div
      className={`group flex items-center gap-3 p-4 rounded-xl border transition-all duration-200
        ${removing ? "animate-slide-out" : "animate-slide-in"}
        ${todo.completed
          ? "bg-green-50/60 border-green-200"
          : "bg-white/80 border-green-100 hover:border-green-300 hover:shadow-md"
        }`}
    >
      <button
        onClick={handleToggle}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200
          ${bouncing ? "animate-check-bounce" : ""}
          ${todo.completed
            ? "bg-green-500 border-green-500"
            : "border-green-300 hover:border-green-500"
          }`}
      >
        {todo.completed && (
          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium transition-all duration-200 ${todo.completed ? "line-through text-green-400" : "text-green-900"}`}>
          {todo.text}
        </p>
        <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${priorityColors[todo.priority]}`}>
            {priorityLabels[todo.priority]}
          </span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${categoryColors[todo.category]}`}>
            {categoryLabels[todo.category]}
          </span>
          {todo.deadline && (
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border
              ${isOverdue ? "bg-red-50 text-red-600 border-red-200" : "bg-green-50 text-green-600 border-green-200"}`}
            >
              {isOverdue && "! "}{todo.deadline}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={handleDelete}
        className="flex-shrink-0 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
        aria-label="削除"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}
