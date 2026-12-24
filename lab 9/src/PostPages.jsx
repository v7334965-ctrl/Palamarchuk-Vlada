import { Link, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowLeft, Plus } from 'lucide-react';
import PageTitle from './PageTitle';
import PostForm from './PostForm';
import PostList from './PostList';

export function PostsPage() {
    return (
        <div className="diary">
            <PageTitle title="Публикации" picture="/notebook.svg" />
            <Link className="button" to="/posts/new"><Plus />Новая запись</Link>
            <PostList preview />
        </div>
    );
}

export function AddPostPage() {
    const navigate = useNavigate();

    return (
        <div className="diary">
            <Link className="back" to="/posts"><ArrowLeft />Все публикации</Link>
            <h1>Новая запись</h1>
            <PostForm onPublish={() => navigate('/posts')} />
        </div>
    );
}

export function SinglePostPage() {
    const { id } = useParams();
    const post = useSelector(state => state.posts.find(item => item.id === Number(id)));

    return (
        <div className="diary">
            <Link className="back" to="/posts"><ArrowLeft />Все публикации</Link>
            {post ? (
                <article>
                    <div className="post-top">{post.date}</div>
                    <h1>{post.title}</h1>
                    <p>{post.text}</p>
                </article>
            ) : <h1>Запись не найдена</h1>}
        </div>
    );
}
