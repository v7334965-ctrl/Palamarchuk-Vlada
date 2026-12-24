import { ADD_PRODUCT, EDIT_PRODUCT, DELETE_PRODUCT } from '../actions';

export default function products(state = [], action) {
    switch (action.type) {
        case ADD_PRODUCT:
            return [...state, action.product];

        case EDIT_PRODUCT:
            return state.map(item =>
                item.id === action.product.id ? action.product : item
            );

        case DELETE_PRODUCT:
            return state.filter(item => item.id !== action.id);

        default:
            return state;
    }
}
