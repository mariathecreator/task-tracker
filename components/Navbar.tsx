import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-3xl mx-auto p-4 flex justify-between items-center">
        <Link href="/" className="font-bold text-slate-900">Task Tracker</Link>
        <div className="space-x-4">
          <Link href="/" className="text-slate-700">Home</Link>
          <Link href="/add" className="text-sm px-3 py-1 bg-slate-100 rounded text-slate-700">Add Task</Link>
        </div>
      </div>
    </nav>
  );
}
