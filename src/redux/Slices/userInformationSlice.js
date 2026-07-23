import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    employeeCode: null,
    employeeName: null,
    message: null,
};
const userInformation = createSlice({
    name: "userInformation",
    initialState,
    reducers: {
        addUserInformationAfterLogin(state, action){
            state.employeeCode = action.payload.employeeCode;
            state.employeeName = action.payload.employeeName;
            state.message = action.payload.message;
        }
    }
})

export const { addUserInformationAfterLogin } = userInformation.actions; // export action creator.
export default userInformation.reducer