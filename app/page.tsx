import TaskCard from "../components/taskcard";
import { readTasks } from "../lib/tasks";


export default async function Home() {
const tasks = await readTasks();


return (
<section>
<h1 className="text-2xl font-bold mb-4">Your Tasks</h1>
<div className="space-y-3">
{tasks.length === 0 ? (
<p>
No tasks yet. <a href="/add" className="text-blue-600">Add one</a>.
</p>
) : (
tasks.map((task: any) => <TaskCard key={task.id} task={task} />)
)}
</div>
</section>
);
}