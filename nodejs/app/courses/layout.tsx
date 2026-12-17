
import type { ReactNode } from 'react';

interface CoursesLayoutProps {
    children: ReactNode;
}

export default function CoursesLayout({ children }: CoursesLayoutProps) {
    return (
        <section style={{
            border: '2px solid #2563eb',
            padding: '16px',
            marginTop: '16px'
        }}>
            <h2>Раздел «Курсы»</h2>
            <p>Здесь собраны мои учебные материалы.</p>

            {children}
        </section>
    );
}
