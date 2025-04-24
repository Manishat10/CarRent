// userSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LoginUser {
    name: string | null;
    email: string | null;
    isAuth: boolean;
    role: string | null;
}

interface UserState {
    user: LoginUser | null;  // Better to use just 'user' instead of 'LoginUser'
}

const initialState: UserState = {
    user: null,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        loginSuccess(state, action: PayloadAction<{
            name: string;
            email: string;
            isAuth: boolean;
            role: string | null;
        }>) {
            state.user = {
                name: action.payload.name,
                email: action.payload.email,
                isAuth: true,  // Always true when login succeeds
                role: action.payload.role,
            };
        },
        logout(state) {
            state.user = null;
        },
    },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;