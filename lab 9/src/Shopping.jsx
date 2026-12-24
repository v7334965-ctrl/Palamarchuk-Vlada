import { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Check, Pencil, Plus, ShoppingBasket, Trash2 } from 'lucide-react';
import { ADD_PRODUCT, EDIT_PRODUCT, DELETE_PRODUCT } from './actions';
import PageTitle from './PageTitle';

const emptyProduct = { name: '', price: '', quantity: '1' };

function money(kopecks) {
    return (kopecks / 100).toLocaleString('ru-RU', {
        style: 'currency', currency: 'RUB'
    });
}

export default function Shopping() {
    const products = useSelector(state => state.products);
    const dispatch = useDispatch();
    const [form, setForm] = useState(emptyProduct);
    const [error, setError] = useState('');
    const nameInput = useRef(null);

    function changeField(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError('');
    }

    function resetForm() {
        setForm(emptyProduct);
        setError('');
    }

    function saveProduct(e) {
        e.preventDefault();
        const name = form.name.trim();
        const price = form.price.trim().replace(',', '.');
        const quantity = Number(form.quantity);

        if (!name) {
            setError('Введите название продукта.');
            return;
        }
        if (!/^\d+([.]\d{1,2})?$/.test(price) || Number(price) <= 0) {
            setError('Укажите цену больше нуля, например 59,90.');
            return;
        }
        if (!Number.isInteger(quantity) || quantity <= 0) {
            setError('Количество должно быть целым числом больше нуля.');
            return;
        }

        // Храним цену в копейках, чтобы сумма считалась точно.
        const product = {
            id: form.id ?? Date.now(),
            name,
            price: Math.round(Number(price) * 100),
            quantity
        };

        dispatch({ type: form.id ? EDIT_PRODUCT : ADD_PRODUCT, product });
        resetForm();
        nameInput.current.focus();
    }

    function editProduct(product) {
        setForm({ ...product, price: (product.price / 100).toFixed(2) });
        setError('');
        nameInput.current.focus();
    }

    function deleteProduct(id) {
        dispatch({ type: DELETE_PRODUCT, id });
        if (form.id === id) resetForm();
    }

    const total = products.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <>
            <PageTitle title="Список покупок" picture="/groceries.svg" />

            <form className="shopping-form" onSubmit={saveProduct}>
                <label>
                    Название продукта
                    <input name="name" ref={nameInput} value={form.name}
                        onChange={changeField} placeholder="Например, молоко" maxLength="80" required />
                </label>
                <label>
                    Цена за штуку, ₽
                    <input name="price" inputMode="decimal" value={form.price}
                        onChange={changeField} placeholder="0,00" maxLength="10" required />
                </label>
                <label>
                    Количество
                    <input name="quantity" type="number" min="1" max="9999" step="1"
                        value={form.quantity} onChange={changeField} required />
                </label>
                <button type="submit">
                    {form.id ? <><Check />Сохранить</> : <><Plus />Добавить</>}
                </button>
                {form.id && <button className="cancel" type="button" onClick={resetForm}>Отмена</button>}
                {error && <p className="error" role="alert">{error}</p>}
            </form>

            <div className="shopping-list">
                <table>
                    <thead>
                        <tr>
                            <th>Продукт</th>
                            <th>Цена</th>
                            <th>Количество</th>
                            <th>Стоимость</th>
                            <th>Действия</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 && (
                            <tr>
                                <td className="empty" colSpan="5">
                                    <ShoppingBasket />
                                    В списке пока нет покупок
                                </td>
                            </tr>
                        )}
                        {products.map(item => (
                            <tr key={item.id} onDoubleClick={() => editProduct(item)}
                                className={form.id === item.id ? 'editing' : ''}>
                                <td>{item.name}</td>
                                <td>{money(item.price)}</td>
                                <td>{item.quantity}</td>
                                <td>{money(item.price * item.quantity)}</td>
                                <td onDoubleClick={e => e.stopPropagation()}>
                                    <button className="icon" title="Изменить"
                                        aria-label={`Изменить ${item.name}`} onClick={() => editProduct(item)}>
                                        <Pencil />
                                    </button>
                                    <button className="icon delete" title="Удалить"
                                        aria-label={`Удалить ${item.name}`} onClick={() => deleteProduct(item.id)}>
                                        <Trash2 />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="total" aria-live="polite">
                    Итого <strong>{money(total)}</strong>
                </div>
            </div>
            {products.length > 0 && (
                <p className="hint">Для редактирования дважды нажмите на строку с продуктом.</p>
            )}
        </>
    );
}
