import { configureStore } from '@reduxjs/toolkit'
import searchSlice from './features/searchSlice'
import CollectionSlice from './features/collectionSlice'
import ThemeSlice from './features/themeSlice'
export const store=configureStore({
    reducer:{
        search:searchSlice,
        Collection:CollectionSlice,
        Theme:ThemeSlice




    }
})
