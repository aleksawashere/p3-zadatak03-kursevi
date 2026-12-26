import { CourseDto } from "@/app/api/courses/route";
import CourseCard from "@/components/CourseCard";

export default async function KurseviPage() {
    // ZAHTEV 4: učitati kurseve sa /api/courses (preko API_URL, bez keširanja)


    return (
        <main className="mx-auto max-w-3xl p-6">
            <h1 className="mb-4 text-2xl font-bold">Kursevi</h1>
            <div className="grid gap-4 sm:grid-cols-2">
                {/* ZAHTEV 5: svaki kurs prikazati komponentom CourseCard */}
            </div>
        </main>
    );
}
