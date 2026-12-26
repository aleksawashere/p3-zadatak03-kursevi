import { boolean, integer, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

// nastavnici – postoje u pripremi
export const teachers = pgTable("teachers", {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({ length: 100 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

// courses: tabela za zahtev 3
export const courses = pgTable("courses", {
    id: uuid().primaryKey().defaultRandom(),
    // ZAHTEV 3: kolone title, espb, active, teacherId i createdAt
    title: varchar({ length: 200 }).notNull(),
    espb: integer().notNull(),
    active: boolean().default(true).notNull(),
    teacherId: uuid("teacher_id").references(() => teachers.id).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});
