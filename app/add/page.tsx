// app/add/page.tsx
import { addTask } from "@/lib/tasks";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Add Task - Task Tracker",
};

export default function AddPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-4 ">Add Task</h1>

      <form action={addTaskAction} className="space-y-3 bg-white p-4 rounded shadow">
        <div>
          <label className="block text-sm text-slate-800">Title</label>
          <input name="title" required className="w-full border p-2 rounded text-slate-900" />
        </div>

        <div>
          <label className="block text-sm text-slate-800">Description</label>
          <textarea name="description" className="w-full border p-2 rounded text-slate-900" />
        </div>

        <div>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
            Add Task
          </button>
        </div>
      </form>
    </section>
  );
}

async function addTaskAction(formData: FormData) {
  "use server";

  const title = (formData.get("title") as string) ?? "Untitled";
  const description = (formData.get("description") as string) ?? "";

  await addTask({
    id: (crypto as any).randomUUID?.() ?? String(Date.now()),
    title,
    description,
    createdAt: new Date().toISOString(),
    completed: false,
  });

  redirect("/");
}
