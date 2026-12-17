
import Link from 'next/link';

export default function CoursesPage() {
    const courses = [
        { id: '1', title: 'Основы Next.js' },
        { id: '2', title: 'Маршрутизация в Next.js' },
        { id: '3', title: 'Работа с React' },
    ];

    return (
        <div>
            <h1>Учебные курсы</h1>
            <p>Выберите интересующий вас курс:</p>

            <ul>
                {courses.map((course) => (
                    <li key={course.id}>
                        <Link href={`/courses/${course.id}`}>
                            {course.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
