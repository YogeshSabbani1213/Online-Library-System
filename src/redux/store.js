//store configuration for the Redux state management
import { configureStore } from '@reduxjs/toolkit';
import booksReducer from "./bookSlice";

export const store = configureStore({
  reducer:{
    books: booksReducer,
  },
});