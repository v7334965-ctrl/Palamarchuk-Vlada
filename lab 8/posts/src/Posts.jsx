import { useState } from 'react';

export function PostForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        if (!title.trim() || !text.trim()) {
            alert('Заполните все поля');
            return;
        }

        onAdd({
            id: Date.now(),
            title: title.trim(),
            text: text.trim(),
            date: new Date().toLocaleString('ru-RU')
        });

        setTitle('');
        setText('');
    }

    return (
        <form className="post-form" onSubmit={handleSubmit}>
            <label>
                Заголовок
                <input
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Название заметки"
                    required
                />
            </label>

            <label>
                Текст
                <textarea
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="О чём хочется рассказать?"
                    rows="5"
                    required
                />
            </label>

            <button type="submit">Опубликовать</button>
        </form>
    );
}

export function PostList({ posts, onDelete }) {
    return (
        <div className="post-list">
            <h3>Все публикации</h3>

            {posts.length === 0 && (
                <p className="hint">Здесь пока нет записей.</p>
            )}

            {posts.map(post => (
                <article className="post" key={post.id}>
                    <span className="post-date">{post.date}</span>
                    <h3>{post.title}</h3>
                    <p>{post.text}</p>

                    <button
                        className="delete"
                        onClick={() => onDelete(post.id)}
                    >
                        Удалить
                    </button>
                </article>
            ))}
        </div>
    );
}

export default function AppComponent() {
    const [posts, setPosts] = useState([]);

    function addPost(post) {
        setPosts([post, ...posts]);
    }

    function deletePost(id) {
        setPosts(posts.filter(post => post.id !== id));
    }

    return (
        <section className="posts">
            <h2>Личный дневник</h2>
            <p className="subtitle">
                Мысли, события и маленькие истории
            </p>

            <PostForm onAdd={addPost} />

            <PostList
                posts={posts}
                onDelete={deletePost}
            />
        </section>
    );
}