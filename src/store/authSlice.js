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
  },
});

export const { allUsers } = authSlice.actions;
export default authSlice.reducer;
