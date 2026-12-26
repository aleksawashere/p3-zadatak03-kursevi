import { db } from "@/db";
import { courses, teachers } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export interface CourseDto {
    id: string;
    title: string;
    espb: number;
    active: boolean;
    teacher: string;
}

// GET /api/courses, ili /api/courses?teacherId=...
export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const teacherId = searchParams.get("teacherId");

    // ZAHTEV 4: vratiti kurseve sa imenom nastavnika, sortirane po naslovu; ako postoji teacherId, samo njegove
    const data: CourseDto[] = await db
        .select({ id: courses.id, title: courses.title, espb: courses.espb, active: courses.active, teacher: teachers.name })
        .from(courses)
        .innerJoin(teachers, eq(courses.teacherId, teachers.id))
        .where(teacherId ? eq(courses.teacherId, teacherId) : undefined)
        .orderBy(courses.title);

    return NextResponse.json(data);
}

// POST /api/courses
export async function POST(req: Request) {
    const { title, espb, teacherId } = (await req.json()) as { title: string; espb: number; teacherId: string };

    // ZAHTEV 4: neispravni podaci (400)
    if (!title?.trim() || !Number.isInteger(espb) || espb <= 0 || !teacherId) {
        return NextResponse.json({ error: "Naslov, ESPB (pozitivan ceo broj) i nastavnik su obavezni" }, { status: 400 });
    }

    // ZAHTEV 4: upisati kurs i vratiti ga (201)
    const [course] = await db
        .insert(courses)
        .values({ title, espb, teacherId })
        .returning();

    return NextResponse.json(course, { status: 201 });
}
