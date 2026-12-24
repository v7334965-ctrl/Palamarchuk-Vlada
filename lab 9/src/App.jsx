import { Routes, Route, NavLink, Link } from 'react-router-dom';
import { ShoppingBasket, NotebookPen, BookOpen } from 'lucide-react';
import Shopping from './Shopping';
import AppComponent from './AppComponent';
import { PostsPage, AddPostPage, SinglePostPage } from './PostPages';

export default function App() {
    return (
        <>
            <header>
                <div className="container header-inner">
                    <Link to="/" className="logo">
                        <img src="/leaf.svg" alt="" width="34" />
                        everyday<span>.</span>
                    </Link>
                    <nav>
                        <NavLink to="/" end><ShoppingBasket />Покупки</NavLink>
                        <NavLink to="/diary"><NotebookPen />Дневник</NavLink>
                        <NavLink to="/posts"><BookOpen />Публикации</NavLink>
                    </nav>
                </div>
            </header>

            <main className="container">
                <Routes>
                    <Route path="/" element={<Shopping />} />
                    <Route path="/diary" element={<AppComponent />} />
                    <Route path="/posts">
                        <Route index element={<PostsPage />} />
                        <Route path="new" element={<AddPostPage />} />
                        <Route path=":id" element={<SinglePostPage />} />
                    </Route>
                    <Route path="*" element={<Link to="/">Вернуться на главную</Link>} />
                </Routes>
            </main>
        </>
    );
}
