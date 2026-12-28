import { useState, useEffect } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { UserRound, Heart, ShoppingBasket, TreePine, Menu, X } from 'lucide-react';
import { Catalog, Favorites, Recipe } from './Catalog';
import { Auth, Profile, Admin } from './Accounts';
import { read, save, demo } from './model';
import Shopping from './Shopping';
import base from './recipes.json';

export default function App() {
    const { pathname } = useLocation();
    const [users, setUsers] = useState(() => read('users', [demo]));
    const [activeId, setActiveId] = useState(() => sessionStorage.getItem('pinch.session'));
    const [custom, setCustom] = useState(() => read('custom', []));
    const [reviews, setReviews] = useState(() => read('reviews', []));
    const [selected, setSelected] = useState([]);
    const [holiday, setHoliday] = useState([]);
    const [menu, setMenu] = useState(false);
    const user = users.find(u => u.id === activeId);
    const recipes = [...custom, ...base];

    useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

    function updateUsers(list) {
        if (!save('users', list)) return false;
        setUsers(list);
        return true;
    }

    function login(id) {
        if (id) sessionStorage.setItem('pinch.session', id);
        else sessionStorage.removeItem('pinch.session');
        setActiveId(id);
    }

    function addRecipe(recipe) {
        const next = [recipe, ...custom];
        if (!save('custom', next)) return false;
        setCustom(next);
        return true;
    }

    function favorite(id) {
        const list = user.favorites;
        const favorites = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
        if (!updateUsers(users.map(u => u.id === user.id ? { ...u, favorites } : u))) {
            alert('Недостаточно места в браузере для сохранения.');
        }
    }

    function saveShopping(shopping) {
        const updated = users.map(u => u.id === user.id ? { ...u, shopping } : u);
        if (updateUsers(updated)) return true;
        alert('Не удалось сохранить список покупок.');
        return false;
    }

    function saveReview(recipeId, rating, comment) {
        if (!user || !Number.isInteger(rating) || rating < 1 || rating > 5 || !comment || comment.length > 500) {
            return false;
        }
        const remaining = reviews.filter(review => review.recipeId !== recipeId || review.userId !== user.id);
        const next = [{ recipeId, userId: user.id, rating, comment }, ...remaining];
        if (!save('reviews', next)) return false;
        setReviews(next);
        return true;
    }

    const productList = recipes.find(r => pathname === '/recipe/' + r.id)?.winter ? holiday : selected;
    const library = { recipes, user, favorite };
    const people = { users, user, updateUsers, login };

    return (
        <div onClick={e => { if (e.target.closest('a')) setMenu(false); }}>
            <header className={pathname === "/" || pathname === "/winter" ? "on-hero" : ""}><div className="wrap bar">
                <Link to="/" className="brand"><span>Kitchen</span><em>Harmony</em></Link>
                <nav className={menu ? 'open' : ''}>
                    <NavLink to="/" end>Рецепты</NavLink>
                    <NavLink to="/winter"><TreePine />Новогоднее меню</NavLink>
                    <NavLink to="/favorites"><Heart />Избранное</NavLink>
                    {user && <NavLink to="/shopping"><ShoppingBasket />Покупки</NavLink>}
                    {user?.role === 'admin' && <NavLink to="/admin">Управление</NavLink>}
                </nav>
                <Link className="btn compact" to={user ? '/profile' : '/login'}>
                    <UserRound /><span>{user ? user.name : 'Войти'}</span>
                </Link>
                <button className="burger" aria-label="Меню" aria-expanded={menu}
                    onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
            </div></header>
            <main className="wrap">
                <Routes>
                    <Route path="/" element={<Catalog key="home" {...library} selected={selected} setSelected={setSelected} />} />
                    <Route path="/winter" element={<Catalog key="winter" {...library} winter selected={holiday} setSelected={setHoliday} />} />
                    <Route path="/recipe/:id" element={<Recipe key={pathname} {...library} selected={productList}
                        saveShopping={saveShopping} {...{ reviews, users, saveReview }} />} />
                    <Route path="/favorites" element={<Favorites {...library} />} />
                    <Route path="/shopping" element={<Shopping {...{user, saveShopping}} />} />
                    <Route path="/login" element={<Auth {...people} />} />
                    <Route path="/register" element={<Auth {...people} register />} />
                    <Route path="/profile" element={user ? <Profile {...people} /> : <Navigate to="/" replace />} />
                    <Route path="/admin" element={user?.role === 'admin'
                        ? <Admin {...people} addRecipe={addRecipe} recipes={recipes} />
                        : <Navigate to="/" replace />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
            <footer className="wrap">
                <span>Рецепты по ингредиентам</span>
                <button className="link" type="button" onClick={() => window.scrollTo(0, 0)}>
                    Наверх <span aria-hidden="true">↑</span>
                </button>
            </footer>
        </div>
    );
}

