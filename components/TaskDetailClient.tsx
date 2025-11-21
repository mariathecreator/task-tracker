// components/TaskDetailClient.tsx
"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function TaskDetailClient() {
  const params = useParams();
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId ?? "(no id)";
  const [task, setTask] = useState<any | null>(null);

  useEffect(() => {
    console.log("Client useParams id:", id);
    if (id && id !== "(no id)") {
      fetch(`/api/tasks?id=${encodeURIComponent(id)}`)
        .then(r => r.json())
        .then(data => setTask(data))
        .catch(err => console.error("fetch task error", err));
    }
  }, [id]);

  if (!id || id === "(no id)") {
    return <p>No id found via client router: {String(id)}</p>;
  }

  return (
    <div>
      <p className="text-sm text-slate-500">Client id: <strong>{id}</strong></p>
      {task ? (
        <div className="mt-4 bg-white p-4 rounded shadow">
          <h3 className="font-semibold text-slate-800">{task.title}</h3>
          <p className="text-sm text-slate-500">{task.description}</p>
        </div>
      ) : (
        <p className="mt-3">Loading task from API...</p>
      )}
    </div>
  );
}
