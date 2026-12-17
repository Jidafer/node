
interface PostPageProps {
    params: Promise<{ id: string }>;
}

export function generateStaticParams() {
    return [
        { id: '1' },
        { id: '2' },
        { id: '3' },
    ];
}

export default async function PostPage({ params }: PostPageProps) {
    const { id } = await params;

    return (
        <div>
            <h1>Пост №{id}</h1>
            <p>
                Это содержимое поста с идентификатором {id}.
            </p>
        </div>
    );
}
