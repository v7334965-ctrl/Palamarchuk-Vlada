import { createStore, combineReducers } from 'redux';
import products from './reducers/products';
import posts from './reducers/posts';

const reducer = combineReducers({ products, posts });

function loadData() {
    try {
        const data = localStorage.getItem('everyday-lab9');
        if (data) return JSON.parse(data);
    } catch {
        console.warn('Не удалось прочитать сохранённые данные');
    }
}

const store = createStore(reducer, loadData());

store.subscribe(() => {
    try {
        localStorage.setItem('everyday-lab9', JSON.stringify(store.getState()));
    } catch {
        console.warn('Изменения сохранятся только до перезагрузки страницы');
    }
});

export default store;
