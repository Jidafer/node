
interface CommentPageProps {
    params: Promise<{
        id: string;
        commentId: string;
    }>;
}

export function generateStaticParams() {
    return [
        { id: '1', commentId: '5' },
        { id: '2', commentId: '10' },
        { id: '3', commentId: '25' },
    ];
}

export default async function CommentPage({ params }: CommentPageProps) {
    const { id, commentId } = await params;

    return (
        <div>
            <h1>Комментарий №{commentId}</h1>
            <p>К посту №{id}</p>
        </div>
    );
}
