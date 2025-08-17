import { configureStore } from "@reduxjs/toolkit";
import  counterReducer  from "../feature/Counter/CounterSlice";

export const Store = configureStore({
  reducer: {
    Counter: counterReducer, 
  },
});
