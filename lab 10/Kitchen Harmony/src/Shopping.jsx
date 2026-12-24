import { Link } from 'react-router-dom';
import { ShoppingBasket, Trash2 } from 'lucide-react';

export default function Shopping({ user, saveShopping }) {
    const list = user?.shopping || [];
    const items = list.flatMap(group => group.items);
    const count = items.filter(item => item.done).length;

    function toggle(id, name) {
        saveShopping(list.map(group => group.id !== id ? group : {
            ...group, items: group.items.map(item => item.name === name ? { ...item, done: !item.done } : item)
        }));
    }

    function clearBought() {
        saveShopping(list.map(group => ({ ...group, items: group.items.filter(item => !item.done) }))
            .filter(group => group.items.length));
    }

    return <section className="page narrow">
        <h1>Список покупок</h1>
        {list.length ? <>
            <div className="toolbar">
                <p>Куплено {count} из {items.length}</p>
                <button className="link" disabled={!count} onClick={clearBought}>Убрать купленное</button>
            </div>
            {list.map(group => <section key={group.id} className="panel shopping">
                <div className="basket-title">
                    <Link to={'/recipe/' + group.id} state={{ from: '/shopping' }}><h3>{group.title}</h3></Link>
                    <button className="link" aria-label={'Удалить из списка. ' + group.title}
                        onClick={() => saveShopping(list.filter(row => row.id !== group.id))}><Trash2 /></button>
                </div>
                <p className="note">Порций: {group.portions}</p>
                {group.items.map(item => <label key={item.name} className={item.done ? 'bought' : ''}>
                    <input type="checkbox" checked={item.done} onChange={() => toggle(group.id, item.name)} />
                    <span>{item.name}</span><b>{item.qty}</b>
                </label>)}
            </section>)}
        </> : <div className="empty">
            <ShoppingBasket />
            <h3>{user ? 'Список пока пуст' : 'За покупками'}</h3>
            <p>{user ? 'В рецепте выберите число порций и добавьте недостающие продукты.' :
                'Войдите, чтобы собирать продукты из рецептов и отмечать купленное.'}</p>
            <Link className="btn" to={user ? '/' : '/login'} state={{from:'/shopping'}}>{user ? 'К рецептам' : 'Войти'}</Link>
        </div>}
    </section>;
}
