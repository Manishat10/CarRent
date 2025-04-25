// store/user/userSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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
  name: 'user',
  initialState,
  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{
        name: string;
        email: string;
        role: string;
      }>
    ) => {
      state.user = {
        name: action.payload.name,
        email: action.payload.email,
        role: action.payload.role,
        isAuth: true,
      };
    },
    logout: (state) => {
      state.user = null;
    },
  },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;
