import { TeacherDto } from "@/app/api/teachers/route";
import Link from "next/link";

export default async function Home() {
    const res = await fetch(`${process.env.API_URL}/api/teachers`, { cache: "no-store" });
    const teachers = (await res.json()) as TeacherDto[];

    return (
        <main className="mx-auto max-w-3xl p-6">
            <h1 className="mb-2 text-2xl font-bold">Kursevi</h1>
            <p className="mb-3 text-gray-600">Nastavnici:</p>
            <ul className="mb-6 flex flex-col gap-1">
                {teachers.map((t) => (
                    <li key={t.id}>{t.name}</li>
                ))}
            </ul>
            <Link href="/kursevi" className="text-indigo-600 hover:underline">Svi kursevi →</Link>
        </main>
    );
}
