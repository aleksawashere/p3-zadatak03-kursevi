import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

// nastavnici – postoje u pripremi
export const teachers = pgTable("teachers", {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({ length: 100 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

// ZAHTEV 3: tabela courses
