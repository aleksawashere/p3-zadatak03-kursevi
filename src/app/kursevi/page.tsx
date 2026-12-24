import { CourseDto } from "@/app/api/courses/route";
import CourseCard from "@/components/CourseCard";

export default async function KurseviPage() {
    const res = await fetch(`${process.env.API_URL}/api/courses`, { cache: "no-store" });
    const courses = (await res.json()) as CourseDto[];

    return (
        <main className="mx-auto max-w-3xl p-6">
            <h1 className="mb-4 text-2xl font-bold">Kursevi</h1>
            <div className="grid gap-4 sm:grid-cols-2">
                {courses.map((c) => (
                    <CourseCard key={c.id} title={c.title} espb={c.espb} teacher={c.teacher} active={c.active} />
                ))}
            </div>
        </main>
    );
}
