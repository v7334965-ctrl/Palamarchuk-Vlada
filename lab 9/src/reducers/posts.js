import { ADD_POST, DELETE_POST } from '../actions';

export default function posts(state = [], action) {
    switch (action.type) {
        case ADD_POST:
            return [action.post, ...state];

        case DELETE_POST:
            return state.filter(post => post.id !== action.id);

        default:
            return state;
    }
}
