
interface CoursePageProps {
    params: Promise<{ id: string }>;
}

export function generateStaticParams() {
    return [
        { id: '1' },
        { id: '2' },
        { id: '3' },
    ];
}

export default async function CoursePage({ params }: CoursePageProps) {
    const { id } = await params;

    return (
        <div>
            <h1>Курс №{id}</h1>
            <p>Это страница выбранного учебного курса.</p>
        </div>
    );
}
