"use client";

interface ProgressRingProps {
  percentage: number;
  total: number;
  completed: number;
}

export default function ProgressRing({ percentage, total, completed }: ProgressRingProps) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#dcfce7"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#22c55e"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="animate-progress transition-all duration-700 ease-out"
            style={{ strokeDashoffset: offset }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-green-700">
            {Math.round(percentage)}%
          </span>
        </div>
      </div>
      <div className="text-sm text-green-800">
        <p className="font-semibold">{completed} / {total} 完了</p>
        <p className="text-green-600 mt-0.5">
          {total === 0 ? "タスクを追加しましょう" : total === completed ? "全て完了!" : "がんばりましょう!"}
        </p>
      </div>
    </div>
  );
}
