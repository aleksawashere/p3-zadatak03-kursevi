import { db } from "@/db";
import { teachers } from "@/db/schema";
import { NextResponse } from "next/server";

export interface TeacherDto {
    id: string;
    name: string;
}

// GET /api/teachers – svi nastavnici, po imenu
export async function GET() {
    const data: TeacherDto[] = await db
        .select({ id: teachers.id, name: teachers.name })
        .from(teachers)
        .orderBy(teachers.name);

    return NextResponse.json(data);
}
