import "./globals.css";
import Navbar from "../components/Navbar";


export const metadata = {
title: "Task Tracker",
description: "Simple task tracker built with Next.js App Router",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body className="min-h-screen bg-slate-50 text-slate-900">
<Navbar />
<main className="max-w-3xl mx-auto p-4">{children}</main>
<footer className="text-center p-4 text-sm text-slate-500">© {new Date().getFullYear()} Task Tracker</footer>
</body>
</html>
);
}
