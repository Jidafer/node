
import Link from 'next/link';

interface Post {
    id: string;
    title: string;
}

export default function BlogPage() {
    const posts: Post[] = [
        { id: '1', title: 'История создания моего сайта' },
        { id: '2', title: 'Введение в Next.js App Router' },
        { id: '3', title: 'Layouts и Templates на практике' },
    ];

    return (
        <div>
            <h1>Блог</h1>
            <p>Мои учебные публикации:</p>

            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <Link href={`/blog/${post.id}`}>
                            {post.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
