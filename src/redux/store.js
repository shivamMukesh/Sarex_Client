import { configureStore } from '@reduxjs/toolkit';
import userInformationReducer from "./Slices/userInformationSlice";
import feStaticDropdownReducer from "./Slices/staticSearchDropdown";

export const store = configureStore({
    devTools: true,
    reducer: {
        userInformation: userInformationReducer,
        feSearchDropdown: feStaticDropdownReducer,
    }
})

