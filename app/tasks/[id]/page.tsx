// app/tasks/[id]/page.tsx
import TaskDetailClientWrapper from "@/components/TaskDetailClientWrapper";

export default function TaskPage() {
  // Server-rendered page can include a client component directly.
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Task Detail </h2>
      <TaskDetailClientWrapper />
    </div>
  );
}
