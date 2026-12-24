import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { PenLine } from 'lucide-react';
import { ADD_POST } from './actions';

export default function PostForm({ onPublish }) {
    const dispatch = useDispatch();
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [error, setError] = useState('');

    function addPost(e) {
        e.preventDefault();
        if (!title.trim() || !text.trim()) {
            setError('Заполните заголовок и текст записи.');
            return;
        }

        const post = {
            id: Date.now(),
            title: title.trim(),
            text: text.trim(),
            date: new Date().toLocaleString('ru-RU', {
                day: 'numeric', month: 'long', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
            })
        };

        dispatch({ type: ADD_POST, post });
        setTitle('');
        setText('');
        setError('');
        if (onPublish) onPublish();
    }

    return (
        <form className="post-form" onSubmit={addPost}>
            <label>
                Заголовок
                <input value={title} onChange={e => setTitle(e.target.value)}
                    placeholder="Название записи" required />
            </label>
            <label>
                Текст
                <textarea rows="4" value={text} onChange={e => setText(e.target.value)}
                    placeholder="Чем запомнился день?" required />
            </label>
            {error && <p className="error" role="alert">{error}</p>}
            <button type="submit"><PenLine />Опубликовать</button>
        </form>
    );
}
