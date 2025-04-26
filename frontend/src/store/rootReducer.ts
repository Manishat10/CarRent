import { combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";


import userReducer from "./User/userSlice";


const appReducer = combineReducers({
    user: userReducer,

});

const rootReducer = (state: any, action: any) => {
    if (action.type === "RESET_STORE") {
        storage.removeItem("persist:root");
        return appReducer(undefined, action);
    }
    return appReducer(state, action);
};

export default rootReducer;

