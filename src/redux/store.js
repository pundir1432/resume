import { combineReducers, createStore } from 'redux';
import { commentReducer, todoReducer } from './reducer';
import countReducer from './count/reducer';

const rootReducer = combineReducers({
  todos: todoReducer,
  comments: commentReducer,
  count: countReducer,
});

const devToolsEnhancer =
  typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION__
    ? window.__REDUX_DEVTOOLS_EXTENSION__()
    : undefined;

const store = createStore(rootReducer, devToolsEnhancer);

export default store;
