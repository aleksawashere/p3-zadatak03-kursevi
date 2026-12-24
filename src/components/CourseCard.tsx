type Props = {
    title: string;
    espb: number;
    teacher: string;
    active: boolean;
};

export default function CourseCard({ title, espb, teacher, active }: Props) {
    return (
        <div className="rounded-lg border p-4 shadow-sm">
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-sm text-gray-500">{teacher}</p>
            <p className="mt-2">{espb} ESPB</p>
            {!active && <span className="mt-2 inline-block rounded bg-red-100 px-2 py-1 text-sm text-red-700">Neaktivan</span>}
        </div>
    );
}
