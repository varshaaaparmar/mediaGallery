import { createSlice } from "@reduxjs/toolkit";
const search = createSlice({
    name: 'search',
    initialState: {
        query: '',
        activeTab: 'Photos',
        results: [],
        loading: false,
        error: null,
        hasSearched:false
    },
    reducers: {
        setQuery(state, action) {
            state.query = action.payload;

        },
        setActiveTab(state, action) {
            state.activeTab = action.payload;

        },
        setResults(state, action) {
            state.results = action.payload;
            state.loading = false;
        },
        setLoading(state, action) {
            state.loading = action.payload;
            state.error = null;
        },
        setError(state, action) {
            state.error = action.payload;
            state.loading = false

        },
        setHasSearched(state,action){
            state.hasSearched=action.payload;
        },
        clearResults(state){
            state.results = []; 
        }

    }
})
export const { setQuery, 
    setActiveTab, 
    clearResults,
    setResults, 
    setLoading, 
    setHasSearched,
    setError } = search.actions;
export default search.reducer;
