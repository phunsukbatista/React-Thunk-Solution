// src/redux/store.js
import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import rootReducer from './reducers/rootReducer';  // Import combined reducers

// Create Redux store and apply thunk middleware for async actions
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
