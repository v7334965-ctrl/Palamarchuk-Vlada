import { useState } from 'react';
import { Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBasket, Pencil, LogOut, UserRound } from 'lucide-react';
import { categories, normalize, passwordHash } from './model';

export function Auth({ users, user, login, updateUsers, register = false }) {
    const { state } = useLocation();
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    if (user) return <Navigate to={state?.from || (user.role === 'admin' ? '/admin' : '/profile')} replace />;

    async function submit(e) {
        e.preventDefault();
        const data = new FormData(e.target);
        const email = normalize(data.get('email'));
        const password = data.get('password');
        let account = users.find(u => u.email === email);
        setError('');
        setBusy(true);
        try {
            if (register) {
                const name = data.get('name').trim();
                if (name.length < 2) return setError('Введите имя от двух символов.');
                if (account) return setError('Эта почта уже зарегистрирована.');
                if (password.trim().length < 8) return setError('Пароль должен содержать минимум 8 символов.');
                const salt = crypto.randomUUID();
                account = { id: crypto.randomUUID(), name, email, salt, role: 'user',
                    favorites: [], hash: await passwordHash(password, salt) };
            } else if (!account || account.hash !== await passwordHash(password, account.salt)) {
                return setError('Неверная почта или пароль.');
            }
            if (state?.pending && !account.favorites.includes(state.pending)) {
                account = { ...account, favorites: [...account.favorites, state.pending] };
            }
            if (state?.basket) {
                const remaining = (account.shopping || []).filter(group => group.id !== state.basket.id);
                account = { ...account, shopping: [state.basket, ...remaining] };
            }
            const list = register ? [...users, account] : users.map(u => u.id === account.id ? account : u);
            if (!updateUsers(list)) return setError('Не удалось сохранить данные в браузере.');
            login(account.id);
        } catch {
            setError('Откройте приложение через localhost и разрешите хранение данных.');
        } finally { setBusy(false); }
    }

    return <section className="auth panel" key={register}>
        <img src="/mark.svg" alt="" width="50" />
        <h1>{register ? 'Регистрация' : 'Вход в профиль'}</h1>
        <p className="benefit">{state?.basket ? 'Сохраните продукты из рецепта в своём списке покупок.' :
            'Сохраняйте любимые рецепты и собирайте список покупок.'}</p>
        <form onSubmit={submit}>
            {register && <label>Имя<input name="name" autoComplete="name" required maxLength="36" placeholder="Ваше имя" /></label>}
            <label>Электронная почта<input type="email" name="email" required autoComplete="email" placeholder="name@example.ru" /></label>
            <label>Пароль<input type="password" name="password" required minLength="8"
                autoComplete={register ? 'new-password' : 'current-password'} placeholder="От 8 символов" /></label>
            {error && <p role="alert">{error}</p>}
            <button className="btn" disabled={busy}>{register ? 'Создать аккаунт' : 'Войти'}<ArrowRight /></button>
        </form>
        <p>{register ? 'Уже есть аккаунт? ' : 'Впервые здесь? '}
            <Link className="link" state={state} to={register ? '/login' : '/register'}>{register ? 'Войти' : 'Зарегистрироваться'}</Link></p>
    </section>;
}

function EditUser({ account, users, updateUsers, cancel, admin }) {
    const [error, setError] = useState('');
    const [done, setDone] = useState(false);
    function saveUser(e) {
        e.preventDefault();
        const data = new FormData(e.target);
        const name = data.get('name').trim();
        const email = normalize(data.get('email'));
        if (name.length < 2) return setError('Введите имя от двух символов.');
        if (users.some(u => u.id !== account.id && u.email === email)) return setError('Эта почта занята.');
        const role = data.get('role') || account.role;
        if (!updateUsers(users.map(u => u.id === account.id ? { ...u, name, email, role } : u))) {
            return setError('Не удалось сохранить изменения.');
        }
        setDone(true);
        setError('');
        if (cancel) cancel();
    }
    return <form onSubmit={saveUser} onChange={() => {setDone(false); setError('');}}>
        <label>Имя<input name="name" required defaultValue={account.name} maxLength="36" /></label>
        <label>Электронная почта<input name="email" type="email" defaultValue={account.email} readOnly={account.id === 'admin'} required /></label>
        {admin && <label>Роль<select name="role" defaultValue={account.role}>
            <option value="user">Пользователь</option><option value="admin">Администратор</option>
        </select></label>}
        {error && <p role="alert">{error}</p>}
        {done && <p className="ready" role="status">Изменения сохранены</p>}
        <div className="actions"><button className="btn">Сохранить</button>
            {cancel && <button className="link" type="button" onClick={cancel}>Отмена</button>}</div>
    </form>;
}

export function Profile({ user, users, updateUsers, login }) {
    return <section className="page narrow">
        <h1>Мой профиль</h1>
        <div className="panel">
            <EditUser account={user} users={users} updateUsers={updateUsers} />
            <Link className="row" to="/favorites"><Heart />Избранное ({user.favorites.length})<ArrowRight /></Link>
            <Link className="row" to="/shopping"><ShoppingBasket />Список покупок<ArrowRight /></Link>
            <button className="link" onClick={() => login(null)}><LogOut />Выйти</button>
        </div>
    </section>;
}

function RecipeForm({ recipes, addRecipe }) {
    const [error, setError] = useState('');
    const [photo, setPhoto] = useState('');
    const navigate = useNavigate();

    function imageChange(e) {
        const file = e.target.files[0];
        setPhoto('');
        setError('');
        if (!file) return;
        if (file.size > 900000 || !['image/png','image/jpeg','image/webp'].includes(file.type)) {
            setError('Выберите JPEG, PNG или WebP до 900 КБ.');
            e.target.value = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = () => setPhoto(reader.result);
        reader.readAsDataURL(file);
    }

    function submit(e) {
        e.preventDefault();
        const data = new FormData(e.target);
        const title = data.get('title').trim();
        if (!title) return setError('Укажите название блюда.');
        if (recipes.some(r => normalize(r.title) === normalize(title))) return setError('Такой рецепт уже есть.');
        const ingredients = [];
        const names = recipes.flatMap(r => r.ingredients.map(i => i[0]));
        for (const line of data.get('ingredients').trim().split('\n')) {
            let [name, qty] = line.split(':').map(s => s.trim());
            if (!name || !qty || !/^\d+([.,]\d+)?(\s|$)/.test(qty) || parseFloat(qty.replace(',', '.')) <= 0) {
                return setError('Каждая строка должна содержать продукт и количество, например «Молоко: 200 мл».');
            }
            if (['соль', 'вода'].includes(normalize(name))) {
                return setError('Воду и соль укажите в шагах приготовления. В поиске они не учитываются.');
            }
            name = names.find(n => normalize(n) === normalize(name)) || name[0].toUpperCase() + name.slice(1).toLowerCase();
            if (ingredients.some(i => normalize(i[0]) === normalize(name))) return setError('Уберите повторяющийся продукт.');
            ingredients.push([name, qty]);
        }
        const steps = data.get('steps').split('\n').map(s => s.trim()).filter(Boolean);
        if (!steps.length) return setError('Опишите приготовление.');
        const recipe = { id: crypto.randomUUID(), title, ingredients, steps,
            minutes: Number(data.get('minutes')), servings: Number(data.get('servings')),
            category: data.get('category'), winter: data.has('winter'), photo: photo || '/mark.svg' };
        if (!addRecipe(recipe)) return setError('Память браузера заполнена. Выберите фото меньшего размера.');
        navigate('/recipe/' + recipe.id);
    }

    return <form className="panel" onSubmit={submit}>
        <label>Название блюда<input name="title" required maxLength="72" /></label>
        <div className="fields">
            <label>Категория<select name="category">{categories.map(c => <option key={c}>{c}</option>)}</select></label>
            <label>Время, мин<input name="minutes" type="number" min="1" max="1440" required /></label>
            <label>Порции<input name="servings" type="number" min="1" max="24" required /></label>
        </div>
        <label>Ингредиенты, каждый с новой строки<textarea rows="4" name="ingredients" placeholder={'Яйца: 2 шт.\nМолоко: 100 мл'} required /></label>
        <label>Приготовление, каждый шаг с новой строки<textarea name="steps" rows="4" required /></label>
        <label>Фото до 900 КБ (по желанию)<input type="file" accept="image/png,image/jpeg,image/webp" onChange={imageChange} /></label>
        <label className="option"><input type="checkbox" name="winter" />Новогоднее меню</label>
        {error && <p role="alert">{error}</p>}
        <button className="btn">Добавить рецепт</button>
    </form>;
}

export function Admin({ users, updateUsers, user, recipes, addRecipe }) {
    const [edit, setEdit] = useState(null);
    const [showForm, setShowForm] = useState(false);
    return <section className="page narrow">
        <h1>Управление</h1>
        <div className="filters">
            <button className="chip" aria-pressed={!showForm} onClick={() => setShowForm(false)}>Пользователи</button>
            <button className="chip" aria-pressed={showForm} onClick={() => setShowForm(true)}>Новый рецепт</button>
        </div>
        {showForm ? <RecipeForm recipes={recipes} addRecipe={addRecipe} /> :
            <div className="panel">{users.map(a =>
                edit === a.id ? <EditUser key={a.id} account={a} {...{users, updateUsers}} admin cancel={() => setEdit(null)} />
                : <div className="person" key={a.id}><UserRound />
                    <div><b>{a.name}</b><p>{a.email}</p><small>{a.role === 'admin' ? 'Администратор' : 'Пользователь'}</small></div>
                    {a.id !== user.id && a.id !== 'admin' &&
                        <button className="link" onClick={() => setEdit(a.id)}><Pencil />Изменить</button>}
                </div>)}</div>}
    </section>;
}
