import PageTitle from './PageTitle';
import PostForm from './PostForm';
import PostList from './PostList';

export default function AppComponent() {
    return (
        <div className="diary">
            <PageTitle title="Личный дневник" picture="/notebook.svg" />
            <PostForm />
            <h2>Мои записи</h2>
            <PostList />
        </div>
    );
}
