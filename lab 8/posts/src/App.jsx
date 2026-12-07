import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import AppComponent from './Posts';
import PostPages from './PostPages';
import './App.css';

export default function App() {
    return (
        <HashRouter>
            <header className="header">
                <div className="header-inner">
                    <div className="logo">
                        diary<span>.</span>
                    </div>

                    <nav>
                        <NavLink to="/" end>
                            Дневник
                        </NavLink>

                        <NavLink to="/journal">
                            Публикации
                        </NavLink>
                    </nav>
                </div>
            </header>

            <main className="container">
                <Routes>
                    <Route path="/" element={<AppComponent />} />

                    <Route
                        path="/journal/*"
                        element={<PostPages />}
                    />
                </Routes>
            </main>

            <footer>
                diary. - место для воспоминаний
            </footer>
        </HashRouter>
    );
}