import { configureStore } from '@reduxjs/toolkit';
import employeesReducer from '../features/employees/employeesSlice.js';
import themeReducer from '../features/theme/themeSlice.js';

export const store = configureStore({
    reducer: {
        employees: employeesReducer,
        theme: themeReducer,
    },
    devTools: import.meta.env.DEV,
});
