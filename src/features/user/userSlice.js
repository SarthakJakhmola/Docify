import { createSlice } from '@reduxjs/toolkit'
const initialState = {
  userId: null
}
export const userSlice = createSlice({
    name:"user",
    initialState:initialState,
    reducers:{
        setUser: (state,action)=>{
            state.userId = action.payload.user._id
        }
    }
})

export const { setUser } = userSlice.actions
export default userSlice.reducer