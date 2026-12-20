import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    allUsers: (state, action)=>{
        state.users = action.payload.users
        console.log("Redux state update", state.users)
    },

    // loginSuccess: (state, action) => {
    //   state.user = action.payload.user;
    //   state.token = action.payload.token;
    //   state.isAuthenticated = true;
    //   localStorage.setItem("token", action.payload.token);
    //   localStorage.setItem("isLogged", "true");
    // },
    // logout: (state) => {
    //   state.user = null;
    //   state.token = null;
    //   state.isAuthenticated = false;
    //   localStorage.removeItem("token");
    //   localStorage.removeItem("isLogged");
    // },
  },
});

export const { allUsers } = authSlice.actions;
export default authSlice.reducer;
