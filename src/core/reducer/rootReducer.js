/** @format */

import { combineReducers } from '@reduxjs/toolkit';
import persistReducer from '../features/persistSlice';

const appReducer = combineReducers({
    persist: persistReducer,
});

const rootReducer = (state, action) => {
    if (action.type === 'persist/logout') {
        // Reset redux state only
        return appReducer(undefined, action);
    }
    return appReducer(state, action);
};

export default rootReducer;
