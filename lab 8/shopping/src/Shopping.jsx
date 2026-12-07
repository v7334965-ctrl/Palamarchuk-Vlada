import { useState } from 'react';

export default function Shopping() {
    const [products, setProducts] = useState([]);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [editId, setEditId] = useState(null);

    function saveProduct(e) {
        e.preventDefault();

        if (!name.trim() || Number(price) <= 0 ||
            Number(quantity) <= 0) {
            alert('Проверьте правильность данных');
            return;
        }

        const product = {
            id: editId ?? Date.now(),
            name: name.trim(),
            price: Number(price),
            quantity: Number(quantity)
        };

        if (editId !== null) {
            setProducts(products.map(item =>
                item.id === editId ? product : item
            ));
        } else {
            setProducts([...products, product]);
        }

        setName('');
        setPrice('');
        setQuantity('');
        setEditId(null);
    }

    function deleteProduct(id) {
        setProducts(products.filter(item => item.id !== id));

        if (editId === id) {
            setName('');
            setPrice('');
            setQuantity('');
            setEditId(null);
        }
    }

    function editProduct(product) {
        setName(product.name);
        setPrice(product.price);
        setQuantity(product.quantity);
        setEditId(product.id);
    }

    const total = products.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    return (
        <section className="shopping">
            <h2>Список покупок</h2>
            <p className="subtitle">
                Планируем покупки и считаем расходы
            </p>

            <form onSubmit={saveProduct}>
                <label>
                    Название продукта
                    <input
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Например, молоко"
                        required
                    />
                </label>

                <label>
                    Цена, ₽
                    <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        required
                    />
                </label>

                <label>
                    Количество
                    <input
                        type="number"
                        min="1"
                        step="1"
                        value={quantity}
                        onChange={e => setQuantity(e.target.value)}
                        required
                    />
                </label>

                <button type="submit">
                    {editId !== null ? 'Сохранить' : 'Добавить'}
                </button>
            </form>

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
                            <td colSpan="5">
                                Список покупок пока пуст
                            </td>
                        </tr>
                    )}

                    {products.map(product => (
                        <tr
                            key={product.id}
                            onDoubleClick={() => editProduct(product)}
                        >
                            <td>{product.name}</td>
                            <td>{product.price.toFixed(2)} ₽</td>
                            <td>{product.quantity}</td>
                            <td>
                                {(product.price * product.quantity).toFixed(2)} ₽
                            </td>
                            <td className="actions">
                                <button
                                    onClick={() => editProduct(product)}
                                >
                                    Изменить
                                </button>
                                <button
                                    className="delete"
                                    onClick={() => deleteProduct(product.id)}
                                >
                                    Удалить
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="total">
                Итого: <strong>{total.toFixed(2)} ₽</strong>
            </div>

            <p className="hint">
                Чтобы изменить покупку, дважды нажмите на её строку.
            </p>
        </section>
    );
}