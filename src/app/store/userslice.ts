import { createSlice } from "@reduxjs/toolkit";


 export type initialuser={
  name:string | null,
  email:string | null
}

interface SetUserDataPayload {
  key: keyof initialuser;  // "name" | "email"
  value: any;
}

let userslice = createSlice({
  name: "user",
  initialState: {
    name: null,
    email: null,
  } as initialuser,
  reducers: {
    setusewrdata: (state, action:{payload:SetUserDataPayload}) => {
      
      state[action.payload.key] = action.payload.value;
    }
  }
});

export const { setusewrdata } = userslice.actions;
export default userslice.reducer;
