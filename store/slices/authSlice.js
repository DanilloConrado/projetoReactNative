import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [], // List of registered users
  currentUser: null, // Currently logged in user
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    registerUser: (state, action) => {
      // action.payload should be the user object { nome, email, senha }
      state.users.push(action.payload);
    },
    loginUser: (state, action) => {
      // action.payload should be the logged in user object
      state.currentUser = action.payload;
    },
    logoutUser: (state) => {
      state.currentUser = null;
    },
  },
});

export const { registerUser, loginUser, logoutUser } = authSlice.actions;

export default authSlice.reducer;
