type Props = {
    // ZAHTEV 5: props title, espb, teacher i active
    title: string;
    espb: number;
    teacher: string;
    active: boolean;
};

export default function CourseCard(props: Props) {
    return (
        <div className="rounded-lg border p-4 shadow-sm">
            {/* ZAHTEV 5: naslov, nastavnik, bodovi i oznaka za kurs koji nije aktivan */}
            <h2 className="text-lg font-semibold">{props.title}</h2>
            <p>{props.teacher}</p>
            <p>{props.espb} ESPB</p>
            {!props.active && <p>Neaktivan</p>}
        </div>
    );
}
