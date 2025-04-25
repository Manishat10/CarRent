import { combineReducers } from "@reduxjs/toolkit";
import useReducer from "./User/userSlice";
const rootReducer = combineReducers({
    // Add your reducers here
    user: useReducer,
});

export default rootReducer;
