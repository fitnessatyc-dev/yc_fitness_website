// redux/themeSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialTheme = localStorage.getItem('yc-theme') || 'light';

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    current: initialTheme
  },
  reducers: {
    setTheme: (state, action) => {
      state.current = action.payload;              // Accept theme value here
      localStorage.setItem('yc-theme', action.payload);
    },
  }
});

export const {setTheme } = themeSlice.actions;
export default themeSlice.reducer;
