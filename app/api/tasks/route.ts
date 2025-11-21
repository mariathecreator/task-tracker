// app/api/tasks/route.ts
import { NextResponse } from "next/server";
import { v4 as uuid } from "uuid";
import { readTasks, addTask, getTaskById } from "@/lib/tasks";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  if (id) {
    const task = await getTaskById(id);
    return NextResponse.json(task ?? {}, { status: task ? 200 : 404 });
  }
  const tasks = await readTasks();
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const data = await req.json();
  const newTask = {
    id: uuid(),
    title: data.title ?? "Untitled",
    description: data.description ?? "",
    createdAt: new Date().toISOString(),
    completed: false,
  };
  await addTask(newTask);
  return NextResponse.json(newTask, { status: 201 });
}
