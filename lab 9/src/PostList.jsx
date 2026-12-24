import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { NotebookPen, Trash2 } from 'lucide-react';
import { DELETE_POST } from './actions';

export default function PostList({ preview = false }) {
    const posts = useSelector(state => state.posts);
    const dispatch = useDispatch();

    if (posts.length === 0) {
        return <div className="empty"><NotebookPen />Здесь пока нет записей</div>;
    }

    return (
        <div className="post-list">
            {posts.map(post => (
                <article key={post.id}>
                    <div className="post-top">
                        <span>{post.date}</span>
                        <button className="icon delete" title="Удалить"
                            aria-label={`Удалить запись ${post.title}`}
                            onClick={() => dispatch({ type: DELETE_POST, id: post.id })}>
                            <Trash2 />
                        </button>
                    </div>
                    <h2><Link to={`/posts/${post.id}`}>{post.title}</Link></h2>
                    <p>{preview && post.text.length > 150
                        ? post.text.slice(0, 150) + '…'
                        : post.text}
                    </p>
                    {preview && <Link to={`/posts/${post.id}`}>Читать полностью →</Link>}
                </article>
            ))}
        </div>
    );
}
