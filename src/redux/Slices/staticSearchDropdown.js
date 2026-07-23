import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    search: "",
    isOpen: false
}
// feSearchDropdown means front end SearchDropdown
const feSearchDropdown = createSlice({
    name: "searchDropdownInFE",
    initialState,
    reducers: {
        triggerWhenOnChangeAndOnClick(state, action){
            state.search = action.payload.search;
            state.isOpen = action.payload.isOpen
        },
        updateOpen(state, action){
            state.isOpen = action.payload.isOpen;
        }
    }
})

export const { triggerWhenOnChangeAndOnClick, updateOpen } = feSearchDropdown.actions // export action creator.
export default feSearchDropdown.reducer

