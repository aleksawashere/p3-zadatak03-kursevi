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

// GET /api/courses – kursevi sa imenom nastavnika, po naslovu; ?teacherId= filtrira
export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const teacherId = searchParams.get("teacherId");

    const data: CourseDto[] = await db
        .select({
            id: courses.id,
            title: courses.title,
            espb: courses.espb,
            active: courses.active,
            teacher: teachers.name,
        })
        .from(courses)
        .innerJoin(teachers, eq(courses.teacherId, teachers.id))
        .where(teacherId ? eq(courses.teacherId, teacherId) : undefined)
        .orderBy(courses.title);

    return NextResponse.json(data);
}

type NewCourse = { title?: string; espb?: number; teacherId?: string };

// POST /api/courses – nov kurs: 400 ako podaci nisu ispravni, 201 sa novim kursom
export async function POST(req: Request) {
    const { title, espb, teacherId } = (await req.json()) as NewCourse;

    if (!title?.trim() || !Number.isInteger(espb) || (espb as number) <= 0 || !teacherId) {
        return NextResponse.json({ error: "Naslov, ESPB (pozitivan ceo broj) i nastavnik su obavezni" }, { status: 400 });
    }

    const [course] = await db
        .insert(courses)
        .values({ title: title.trim(), espb: espb as number, teacherId })
        .returning();

    return NextResponse.json(course, { status: 201 });
}
