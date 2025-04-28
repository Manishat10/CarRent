import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ILoggedUser } from "../../types/user";

interface UserState {
    user: ILoggedUser | null
    role: string;
    isAuth: boolean;
}

const initialState: UserState = {
    user: null,
    role: "Visitor", // Default role
    isAuth: false,
};

const userSlice = createSlice({
    name: "username",
    initialState,
    reducers: {
        loginSuccess: (
            state,
            action: PayloadAction<{
                user: {
                    id: string;
                    email: string;
                    firstName: string;
                    lastName: string;
                    role: string;
                },
                role: string;
                isAuth: boolean;
            }>
        ) => {
            state.user = {
                id: action.payload.user.id,
                email: action.payload.user.email,
                firstName: action.payload.user.firstName,
                lastName: action.payload.user.lastName,
                role: action.payload.user.role
            };
            state.role = action.payload.role;
            state.isAuth = action.payload.isAuth;
        },
        logout: (state) => {
            state.user = null;
            state.role = "Visitor";
            state.isAuth = false;
        },
    },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;
