"use client";
import Link from "next/link";

export default function TaskCard({ task }: { task: any }) {
  return (
    <article className="p-4 bg-white rounded shadow-sm flex justify-between">
      <div>
        <h3 className="font-semibold text-slate-900">{task.title}</h3>
        <p className="text-sm text-slate-700 truncate">{task.description}</p>
      </div>
      <div className="text-right">
        <p className="text-xs text-slate-600">{new Date(task.createdAt).toLocaleString()}</p>
        <Link href={`/tasks/${encodeURIComponent(task.id)}`} className="text-blue-700 text-sm font-medium">
          View
        </Link>
      </div>
    </article>
  );
}
