import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
    user: LoginUser | null;  // Better to use just 'user' instead of 'LoginUser'
}

interface LoginUser {
    name: string;
    email: string;
    role: string;
    isAuth: boolean;
}

interface UserState {
    user: LoginUser | null;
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
                role: action.payload.role || "Client",
            };
        },
        logout(state) {
            state.user = null;
        },
    },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;