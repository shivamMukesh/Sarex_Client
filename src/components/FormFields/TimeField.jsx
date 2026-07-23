import React from "react";
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs from 'dayjs';

export default function TimeInput({
    label,
    value = "",
    setterFunction,
    // onChange = () => {},
    // helperText = "",
    // error = "",
    id,
    name,
    disabled = false,
    error,
    style
    }) {
    const inputId = id || name || `time-${Math.random().toString(36).slice(2, 9)}`;
    console.log("inputId:",inputId);
    console.log("value:",value);
    // function getCurrentTime(){
    //     const now = new Date();
    //     const hh = String(now.getHours()).padStart(2, "0");
    //     const mm = String(now.getMinutes()).padStart(2, "0");
    //     // return `${hh}:${mm}`;
    //     return now
    // }
    function getCurrentTime(){
        const now = new dayjs();
        console.log("now:",now);
        
        return now
    }
    const defaultTime = value || getCurrentTime();

    return (
        <div className={`${style} ?? flex flex-col gap-1 `}>
        {/* <div className={`col-span-2 lg:flex lg:flex-col lg:gap-1 `}> */}
            {label && (
                <label htmlFor={inputId} className="">
                    {label}
                </label>
            )}
            <TimePicker 
                ampm={false}
                type="time"
                id={inputId}
                name={name}
                value={dayjs(defaultTime)}
                // value={defaultTime}
                onChange={(e)=>{setterFunction(e)}}
                // onChange={setterFunction}
                disabled={disabled}
                // className={`border ${ error ? 'border-red-500' : 'border-gray-400' } bg-white  text-primary`} 
                slotProps={{
                    textField: { 
                        size: 'small' ,
                        sx: {
                            bgcolor: "#FFFFFF",
                            '& .MuiPickersOutlinedInput-notchedOutline': {
                                borderRadius: '0 !important',
                            },
                            '& fieldset': {
                                borderRadius: '0 !important',
                            },
                            '& .MuiPickersOutlinedInput-root': {
                                borderRadius: '0 !important',
                            }
                        }
                    }
                }}
            />

            {/* <input
                type="time"
                id={inputId}
                name={name}
                value={defaultTime}
                // onChange={(e)=>{setterFunction(e.target.value)}}
                onChange={setterFunction}
                disabled={disabled}
                className={`border ${ error?.errForEndTime === "End time should not be less than start time" ? 'border-red-500' : 'border-gray-400' } bg-white px-4 py-2 text-primary`}
                // step="60"
                // aria-invalid={!!error}
                // aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-help` : undefined}
            /> */}
            {
                error &&
                <p className="text-red-500 text-xs">{error}</p>
            }

            {/* <div className="mt-1 text-xs">
                {error ? (
                <p id={`${inputId}-error`} className="text-red-600">{error}</p>
                ) : helperText ? (
                <p id={`${inputId}-help`} className="text-gray-500">{helperText}</p>
                ) : null}
            </div> */}
        </div>
    );
}
