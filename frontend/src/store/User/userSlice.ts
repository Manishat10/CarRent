import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define user structure based on Lambda response
interface User {
    idToken: string;
    role: string;
    userId: string;
    userImageUrl: string;
    username: string;
}

interface UserState {
    user: User | null;
    isAuth: boolean;
}

const initialState: UserState = {
    user: null,
    isAuth: false,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        loginSuccess: (
            state,
            action: PayloadAction<{
                user: {
                    idToken: string;
                    role: string;
                    userId: string;
                    userImageUrl: string;
                    username: string;
                };
                isAuth: boolean;
            }>
        ) => {
            state.user = {
                idToken: action.payload.user.idToken,
                role: action.payload.user.role,
                userId: action.payload.user.userId,
                userImageUrl: action.payload.user.userImageUrl,
                username: action.payload.user.username,
            };
            state.isAuth = action.payload.isAuth;
        },
        logout: (state) => {
            state.user = null;
            state.isAuth = false;
        },
    },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;
