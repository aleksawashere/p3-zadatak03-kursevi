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

}

// POST /api/courses
export async function POST(req: Request) {
    const { title, espb, teacherId } = (await req.json()) as { title: string; espb: number; teacherId: string };

    // ZAHTEV 4: neispravni podaci (400)


    // ZAHTEV 4: upisati kurs i vratiti ga (201)

}
