export type Priority = "high" | "medium" | "low";
export type Category = "work" | "personal" | "other";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  deadline: string | null;
  createdAt: string;
}

export const priorityLabels: Record<Priority, string> = {
  high: "高",
  medium: "中",
  low: "低",
};

export const categoryLabels: Record<Category, string> = {
  work: "仕事",
  personal: "プライベート",
  other: "その他",
};

export const priorityColors: Record<Priority, string> = {
  high: "bg-red-100 text-red-700 border-red-300",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-300",
  low: "bg-blue-100 text-blue-700 border-blue-300",
};

export const categoryColors: Record<Category, string> = {
  work: "bg-emerald-100 text-emerald-700 border-emerald-300",
  personal: "bg-purple-100 text-purple-700 border-purple-300",
  other: "bg-gray-100 text-gray-600 border-gray-300",
};
