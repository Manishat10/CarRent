import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
    isLoggedIn: boolean;
    id: string;
    name: string;
    email: string;
    role: string;
}

const initialState: UserState = {
    isLoggedIn: false,
    id: "",
    name: "",
    email: "",
    role: "",
};

const loginSlice = createSlice({
    name: "login",
    initialState,
    reducers: {
        setLogin: (_state, action: PayloadAction<UserState>) => {
            return { ...action.payload, isLoggedIn: true };
        },
        logout: () => initialState,
    },
});

export const { setLogin, logout } = loginSlice.actions;
export default loginSlice.reducer;
