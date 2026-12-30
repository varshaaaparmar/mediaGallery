import { createSlice } from "@reduxjs/toolkit";

const collectionSlice = createSlice({
    name: "Collection",
    initialState: {
        savedItems: []
    },
    reducers: {
        addToCollection: (state, action) => {
            state.savedItems.push(action.payload);
        },

        removeFromCollection: (state, action) => {
            state.savedItems = state.savedItems.filter(
                (item) => item.id !== action.payload
            );
        }
    }
});

export const { addToCollection, removeFromCollection } =
    collectionSlice.actions;

export default collectionSlice.reducer;
