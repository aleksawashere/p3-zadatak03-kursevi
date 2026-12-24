import { db } from "./index";
import { teachers } from "./schema";

const TEACHER_IDS = {
    PETROVIC: "00000000-0000-0000-0000-000000000f01",
    JOVANOVIC: "00000000-0000-0000-0000-000000000f02",
    ILIC: "00000000-0000-0000-0000-000000000f03",
} as const;

await db.insert(teachers).values([
    { id: TEACHER_IDS.PETROVIC, name: "dr Ana Petrović" },
    { id: TEACHER_IDS.JOVANOVIC, name: "dr Marko Jovanović" },
    { id: TEACHER_IDS.ILIC, name: "dr Jelena Ilić" },
]).onConflictDoNothing();

process.exit(0);
