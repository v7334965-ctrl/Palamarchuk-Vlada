import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Search, Heart, Clock3, UsersRound, Plus, X, ArrowUpRight, ArrowLeft,
    ShoppingBasket, Snowflake, Utensils, ChevronLeft, ChevronRight, Check, ChevronDown, Minus, ChefHat, ArrowDownWideNarrow } from 'lucide-react';
import { categories, matchRecipes, normalize } from './model';
import Reviews from './Reviews';

function Ingredients({ recipes, selected, setSelected, winter }) {
    const [query, setQuery] = useState('');
    const [open, setOpen] = useState(false);
    const all = [...new Set(recipes.flatMap(r => r.ingredients.map(i => i[0])))];
    const found = all.filter(s => normalize(s).includes(normalize(query)) && !selected.includes(s))
        .sort((a, b) => a.localeCompare(b, 'ru'));

    function toggle(s) {
        setSelected(selected.includes(s) ? selected.filter(x => x !== s) : [...selected, s]);
        setQuery('');
        setOpen(false);
    }

    return (
        <div className="picker">
            <div className="search" onBlur={e => {
                if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
            }}>
                <Search />
                <input aria-label="Поиск ингредиентов" placeholder={winter ? 'Поиск по продуктам' : 'Например, молоко или яблоки'}
                    value={query} onChange={e => { setOpen(true); setQuery(e.target.value); }}
                    onFocus={() => setOpen(true)} onClick={() => setOpen(true)}
                    onKeyDown={e => {
                        if (e.key === 'Enter' && found.length) toggle(found[0]);
                        if (e.key === 'Escape') setOpen(false);
                    }} />
                <button aria-label="Список ингредиентов" aria-expanded={open}
                    onClick={() => setOpen(!open)}><ChevronDown /></button>
                {open && <div className="choices">
                    {found.map(name => <button key={name} onClick={() => toggle(name)}>{name}<Plus /></button>)}
                    {!found.length && <p>Других совпадений нет</p>}
                </div>}
            </div>
            <div className="quick">
                {(winter ? ['Мёд', 'Корица', 'Апельсины'] : ['Яйца', 'Молоко', 'Помидоры', 'Яблоки']).map(name =>
                    <button key={name} aria-pressed={selected.includes(name)} onClick={() => toggle(name)}>
                        {selected.includes(name) ? <Check /> : <Plus />}{name}
                    </button>)}
            </div>
        </div>
    );
}

function Like({ user, recipe, favorite }) {
    const navigate = useNavigate();
    const location = useLocation();
    const active = user?.favorites.includes(recipe.id) || false;
    return <button className="like" aria-pressed={active}
        aria-label={(active ? 'Убрать из избранного. ' : 'В избранное. ') + recipe.title}
        onClick={() => user ? favorite(recipe.id) : navigate('/login', {
            state: { from: location.pathname, pending: recipe.id }
        })}><Heart fill={active ? 'currentColor' : 'none'} /></button>;
}

function Cards({ matches, user, favorite, selected }) {
    const location = useLocation();
    return <div className="cards">
        {matches.map(({recipe, missing}) => (
            <article key={recipe.id} className="card">
                <Link to={'/recipe/' + recipe.id} state={{ from: location.pathname }}>
                    <div className="cover"><img src={recipe.photo} alt={recipe.title} /></div>
                    <div className="info">
                        <span className="category">{recipe.category}</span>
                        <span><Clock3 />{recipe.minutes} мин</span>
                        <span><UsersRound />{recipe.servings}</span>
                    </div>
                    <h3>{recipe.title}</h3>
                    {selected.length > 0 && (missing.length
                        ? <p className="missing">Докупить: {missing.join(', ').toLowerCase()}</p>
                        : <p className="ready"><Check />Все продукты есть</p>)}
                </Link>
                <Like {...{user, recipe, favorite}} />
            </article>
        ))}
    </div>;
}

export function Catalog({ recipes, user, favorite, selected, setSelected, winter = false }) {
    const [category, setCategory] = useState('');
    const [exact, setExact] = useState(false);
    const [fast, setFast] = useState(false);
    const [slide, setSlide] = useState(0);
    const features = ['cake', 'pizza', 'pancakes'].map(id => recipes.find(r => r.id === id));
    const featured = features[slide];
    const list = recipes.filter(r => r.winter === winter);
    const menu = ['Закуски', 'Салаты', 'Горячее', 'Десерты', 'Напитки', 'Завтраки'];
    const filters = (winter ? menu : categories).filter(c => list.some(r => r.category === c));
    const matches = matchRecipes(list, selected, category, exact, fast);

    function reset() {
        setCategory('');
        setSelected([]);
        setExact(false);
        setFast(false);
    }

    return <>
        <section className={winter ? "hero festive" : "hero"}>
            <div className="hero-bg">
                <img key={featured.id} src={winter ? 'photos/table.jpg' : featured.photo} alt="" />
            </div>
            <div className="wrap hero-inner">
                <div className="hero-copy">
                    <div className="season">{winter ? <><Snowflake />31 декабря<Snowflake /></> : <><Utensils />Домашняя кухня</>}</div>
                    <h1>{winter ? 'Новогоднее' : 'Что сегодня'}<em>{winter ? 'меню' : 'приготовить?'}</em></h1>
                    <p>{winter ? 'Соберите праздничный стол для близких' : 'Выберите продукты, которые есть дома'}</p>
                    <Ingredients recipes={list} {...{selected, setSelected, winter}} />
                </div>
                {!winter && <div className="slider">
                    <Link to={'/recipe/' + featured.id} state={{from: '/'}}
                        className="featured">{featured.title}<ArrowUpRight /></Link>
                    <div className="slides">
                        <button aria-label="Предыдущий рецепт" onClick={() => setSlide((slide + 2) % 3)}><ChevronLeft /></button>
                        {features.map((r, i) => <button key={r.id} aria-label={r.title}
                            aria-pressed={i === slide} onClick={() => setSlide(i)}><img src={r.photo} alt="" /></button>)}
                        <button aria-label="Следующий рецепт" onClick={() => setSlide((slide + 1) % 3)}><ChevronRight /></button>
                    </div>
                </div>}
            </div>
        </section>

        <div className="toolbar">
            <h2>{selected.length ? 'Подходящие рецепты' : winter ? 'К праздничному столу' : 'Все рецепты'}
                <small>{matches.length}</small></h2>
            <label className="order"><ArrowDownWideNarrow />
                <select aria-label="Сортировка" value={fast ? 'fast' : 'default'}
                    onChange={e => setFast(e.target.value === 'fast')}>
                    <option value="default">По умолчанию</option><option value="fast">Сначала быстрые</option>
                </select>
            </label>
        </div>
        {selected.length > 0 && <div className="selected">
            {selected.map(s => <button className="chip" key={s}
                onClick={() => setSelected(selected.filter(x => x !== s))}>{s}<X /></button>)}
            <button className="link" onClick={reset}>Сбросить</button>
            <label><input type="checkbox" checked={exact} onChange={e => setExact(e.target.checked)} />
                Только из моих продуктов</label>
        </div>}
        <div className="filters">
            {['', ...filters].map(c => <button className="chip" key={c}
                aria-pressed={category === c} onClick={() => setCategory(c)}>{c || 'Все'}</button>)}
        </div>
        {matches.length && winter && !category && !selected.length && !fast
            ? filters.map((name, i) => <section key={name} className="course">
                <h2><small>0{i + 1}</small>{name}<Snowflake /></h2>
                <Cards {...{user, favorite, selected}} matches={matches.filter(m => m.recipe.category === name)} />
            </section>)
            : matches.length ? <Cards {...{matches, user, favorite, selected}} />
            : <div className="empty"><ChefHat /><h3>Таких рецептов пока нет</h3>
                <p>Измените набор продуктов или выберите другую категорию.</p>
                <button className="btn" onClick={reset}>Сбросить фильтры</button></div>}
    </>;
}

export function Favorites({ recipes, user, favorite }) {
    const matches = recipes.filter(r => user?.favorites.includes(r.id)).map(recipe => ({ recipe }));
    return <section className="page">
        <h1>Избранное</h1>
        {matches.length ? <Cards {...{matches, user, favorite}} selected={[]} /> :
            <div className="empty"><Heart /><h3>{user ? 'Здесь пока нет рецептов' : 'Сохраните любимые рецепты'}</h3>
                <p>{user ? 'Нажмите на сердечко на фотографии блюда.' : 'Войдите, чтобы собрать свою кулинарную книгу.'}</p>
                <Link className="btn" to={user ? '/' : '/login'} state={{from:'/favorites'}}>{user ? 'К рецептам' : 'Войти'}</Link>
            </div>}
    </section>;
}

export function Recipe({ recipes, selected, user, favorite, saveShopping, reviews, users, saveReview }) {
    const navigate = useNavigate();
    const { id } = useParams();
    const { state } = useLocation();
    const recipe = recipes.find(r => r.id === id);
    const [portions, setPortions] = useState(recipe?.servings);
    if (!recipe) return <div className="page"><h2>Рецепт не найден</h2><Link to="/">К рецептам</Link></div>;
    function amount(text) {
        return text.replace(/^\d+([.,]\d+)?/, value =>
            (Number(value.replace(',', '.')) * portions / recipe.servings)
                .toLocaleString('ru-RU', { maximumFractionDigits: 2 }));
    }
    const items = recipe.ingredients.filter(([name]) => !selected.includes(name))
        .map(([name, qty]) => ({ name, qty: amount(qty), done: false }));
    const saved = user?.shopping?.find(group => group.id === id);
    const unchanged = saved && saved.portions === portions && saved.items.length === items.length
        && saved.items.every((item, i) => item.name === items[i].name);

    function addShopping() {
        const basket = { id, title: recipe.title, portions, items };
        if (!user) return navigate('/login', { state: { basket, from: '/shopping' } });
        const rest = (user.shopping || []).filter(group => group.id !== id);
        if (saveShopping([basket, ...rest])) navigate('/shopping');
    }

    return <section className="page">
        <Link className="back" to={state?.from || '/'}><ArrowLeft />Назад к списку</Link>
        <div className="detail">
            <div className="picture"><img src={recipe.photo} alt={recipe.title} />
                <Like {...{user, recipe, favorite}} /></div>
            <div>
                <div className="info"><span className="category">{recipe.category}</span><span><Clock3 />{recipe.minutes} мин</span></div>
                <h1>{recipe.title}</h1>
                <div className="counter">Порции
                    <button aria-label="Уменьшить" disabled={portions <= 1} onClick={() => setPortions(portions - 1)}><Minus /></button>
                    {portions}
                    <button aria-label="Увеличить" disabled={portions >= 24} onClick={() => setPortions(portions + 1)}><Plus /></button>
                </div>
                <h3>Ингредиенты</h3>
                <ul>{recipe.ingredients.map(([name, qty]) => <li key={name}>
                    <span>{selected.includes(name) && <Check />}{name}</span><b>{amount(qty)}</b></li>)}</ul>
                <p className="note">Вода и соль при подборе не учитываются.</p>
                {!items.length ? <p className="ready"><Check />Все продукты есть</p> :
                    unchanged ? <Link className="btn buy" to="/shopping"><ShoppingBasket />Открыть список покупок</Link> :
                    <button className="btn buy" onClick={addShopping}><ShoppingBasket />
                        {saved ? 'Обновить список покупок' : 'В список покупок'} ({items.length})
                    </button>}
            </div>
        </div>
        <div className="steps"><h2>Приготовление</h2>
            {recipe.steps.map((text, i) => <p key={i}><b>{i + 1}</b>{text}</p>)}
        </div>
        <Reviews key={user?.id || 'guest'} recipeId={id}
            reviews={reviews.filter(review => review.recipeId === id)} {...{ user, users, saveReview }} />
    </section>;
}
