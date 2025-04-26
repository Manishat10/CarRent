// store/username/userSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LoginUser {
  username: string;
  email: string;
}

interface UserState {
  username: LoginUser | null;
  email: string | null;
  role: string;
  isAuth: boolean;
}

const initialState: UserState = {
  username: null,
  email: null,
  role: "Visitor", // Default role
  isAuth: false,
};

const userSlice = createSlice({
  name: 'username',
  initialState,
  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{
        username: string;
        email: string;
        role: string;
        isAuth: boolean;
      }>
    ) => {
      state.username = {
        username: action.payload.username,
        email: action.payload.email,
      };
      state.role = action.payload.role;
      state.isAuth = true;
    },
    logout: (state) => {
      state.username = null;
      state.role = "Visitor";
      state.isAuth = false;
    },
  },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;
