import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Reviews({ recipeId, user, reviews, users, saveReview }) {
    const mine = reviews.find(review => review.userId === user?.id);
    const [rating, setRating] = useState(mine?.rating || 0);
    const [comment, setComment] = useState(mine?.comment || '');
    const [message, setMessage] = useState('');
    const mean = reviews.length
        ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length)
            .toLocaleString('ru-RU', { maximumFractionDigits: 1 })
        : null;

    function submit(event) {
        event.preventDefault();
        if (!rating || !comment.trim()) {
            setMessage('Поставьте оценку и напишите отзыв.');
            return;
        }
        setMessage(saveReview(recipeId, rating, comment.trim())
            ? 'Отзыв сохранён.' : 'Не удалось сохранить отзыв в браузере.');
    }

    return <section className="reviews" aria-labelledby="reviews-title">
        <div className="reviews-heading">
            <h2 id="reviews-title">Отзывы</h2>
            {mean && <span className="reviews-score">★ {mean} из 5 · {reviews.length}</span>}
        </div>
        {reviews.length === 0 && <p className="note">Отзывов пока нет.</p>}
        {reviews.map(review => <article className="review" key={review.userId}>
            <div className="reviews-heading">
                <strong>{users.find(account => account.id === review.userId)?.name || 'Пользователь'}</strong>
                <span className="review-stars" role="img" aria-label={`Оценка ${review.rating} из 5`}>
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </span>
            </div>
            <p>{review.comment}</p>
        </article>)}
        {user ? <form className="panel review-form" onSubmit={submit}>
            <fieldset>
                <legend>{mine ? 'Ваш отзыв' : 'Ваша оценка'}</legend>
                <div className="review-rating">
                    {[1, 2, 3, 4, 5].map(value => <label key={value} className={value <= rating ? 'filled' : ''}>
                        <input type="radio" name="rating" value={value} checked={value === rating}
                            aria-label={`Оценка ${value} из 5`} onChange={() => { setRating(value); setMessage(''); }} />
                        <span aria-hidden="true">{value <= rating ? '★' : '☆'}</span>
                    </label>)}
                </div>
            </fieldset>
            <label>Как получилось блюдо?
                <textarea rows="3" maxLength="500" required value={comment}
                    onChange={event => { setComment(event.target.value); setMessage(''); }} />
            </label>
            <button className="btn">{mine ? 'Сохранить изменения' : 'Оставить отзыв'}</button>
            {message && <p className="note" role="status">{message}</p>}
        </form> : <p className="note"><Link className="link" to="/login" state={{ from: '/recipe/' + recipeId }}>
            Войдите, чтобы оставить отзыв
        </Link></p>}
    </section>;
}
