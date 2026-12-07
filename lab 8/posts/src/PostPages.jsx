import { useState } from 'react';
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { PostForm } from './Posts';

function PostsPage({ posts, onDelete }) {
    return (
        <section>
            <div className="page-heading">
                <h2>Мои публикации</h2>

                <Link className="button" to="/journal/new">
                    + Новая запись
                </Link>
            </div>

            {posts.length === 0 && (
                <p className="hint">Пока нет публикаций.</p>
            )}

            {posts.map(post => (
                <article className="post" key={post.id}>
                    <span className="post-date">{post.date}</span>

                    <h3>
                        <Link to={`/journal/${post.id}`}>
                            {post.title}
                        </Link>
                    </h3>

                    <p>
                        {post.text.length > 120
                            ? post.text.slice(0, 120) + '...'
                            : post.text}
                    </p>

                    <div className="actions">
                        <Link to={`/journal/${post.id}`}>
                            Читать полностью
                        </Link>

                        <button
                            className="delete"
                            onClick={() => onDelete(post.id)}
                        >
                            Удалить
                        </button>
                    </div>
                </article>
            ))}
        </section>
    );
}

function AddPostPage({ onAdd }) {
    const navigate = useNavigate();

    function addPost(post) {
        onAdd(post);
        navigate('/journal');
    }

    return (
        <section>
            <Link className="back" to="/journal">
                ← Все публикации
            </Link>

            <h2>Новая запись</h2>

            <PostForm onAdd={addPost} />
        </section>
    );
}

function SinglePostPage({ posts }) {
    const { id } = useParams();

    const post = posts.find(item => item.id === Number(id));

    if (!post) {
        return (
            <section>
                <h2>Запись не найдена</h2>
                <Link to="/journal">Вернуться к публикациям</Link>
            </section>
        );
    }

    return (
        <section>
            <Link className="back" to="/journal">
                ← Все публикации
            </Link>

            <article className="single-post">
                <span className="post-date">{post.date}</span>
                <h2>{post.title}</h2>
                <p>{post.text}</p>
            </article>
        </section>
    );
}

export default function PostPages() {
    const [posts, setPosts] = useState([]);

    function addPost(post) {
        setPosts([post, ...posts]);
    }

    function deletePost(id) {
        setPosts(posts.filter(post => post.id !== id));
    }

    return (
        <Routes>
            <Route
                index
                element={
                    <PostsPage
                        posts={posts}
                        onDelete={deletePost}
                    />
                }
            />

            <Route
                path="new"
                element={<AddPostPage onAdd={addPost} />}
            />

            <Route
                path=":id"
                element={<SinglePostPage posts={posts} />}
            />
        </Routes>
    );
}