import { createSlice } from "@reduxjs/toolkit";
const Theme=createSlice({
    name:'Theme',
    initialState:{
        theme:'dark'
    },
    reducers:{
        setTheme(state,action){
            state.theme=action.payload;
        }


    }
})
export const {setTheme}=Theme.actions;
export default Theme.reducer