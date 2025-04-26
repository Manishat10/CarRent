import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  username: string;
  email: string | null;
  role: string;
  isAuth: boolean;
}

const initialState: UserState = {
  username: '',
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
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.role = action.payload.role;
      state.isAuth = action.payload.isAuth;
    },
    logout: (state) => {
      state.username = '';
      state.email = null;
      state.role = "Visitor";
      state.isAuth = false;
    },
  },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;