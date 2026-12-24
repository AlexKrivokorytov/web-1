import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchEmployees = createAsyncThunk('employees/fetch', async (_, { rejectWithValue }) => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Request failed');

        const employees = await response.json();
        if (!Array.isArray(employees)) throw new Error('Invalid response');
        return employees;
    } catch (error) {
        return rejectWithValue(error.message || 'Could not load employees');
    }
});
