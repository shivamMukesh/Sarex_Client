import React from 'react'
import { Autocomplete, TextField } from "@mui/material";

const TextAndDropdown = ({
    name,
    label, 
    selectedValue,
    textValue,
    options, 
    fetchOptions, 
    setInputValue, 
    setSelectInputValue, 
    isDisable,
    error,
    // handleEnter
}) => {
    console.log("selectedValue:",selectedValue);
    console.log("textValue:",textValue);
    
    return (
        <div className='w-full'> 
            <label htmlFor={name} className='flex flex-col gap-1'>
                {label}
                {console.log("options:",options)}
                <Autocomplete
                    freeSolo
                    value={selectedValue}
                    onChange={(e, newValue)=>{
                        console.log("e,newValue",e, newValue)
                        setSelectInputValue(newValue)
                    }}
                    inputValue={textValue}
                    onInputChange={(e, newInput)=>{
                        setInputValue(newInput);
                        fetchOptions(newInput)
                    }}
                    options={options}
                    id={name}
                    disabled={isDisable}
                    getOptionKey={(option)=>option.id}
                    getOptionLabel={(option) => option.label || '' }
                    // onKeyDown={(e)=>{
                    //     console.log("eee:",e);
                    //     console.log("eeTExt:",textValue);
                        
                    //     if(e.key === "Enter"){
                    //         setSelectInputValue(textValue)

                    //     }
                    // }}
                    renderInput={(params)=>(
                        // console.log("params:",params),
                        // <TextField {...params} onKeyDown={(e)=>{
                        //     if (e.key === 'Enter') {
                        //         setSelectInputValue(textValue); // manually save on Enter
                        //     }
                        // }}/>
                        <div ref={params.InputProps.ref}>
                            {/* {console.log("params.inputProps:",params.inputProps)} */}
                            <input
                                type='text'
                                {...params.inputProps}
                                className={`w-full border ${error ? `border-red-500` : `border-gray-400` }  bg-white px-4 py-2 text-primary`}
                            />
                        </div>
                    )}
                />
            </label>
            {
                error ?
                <p className={` text-red-500 text-xs`}>{error}</p>
                : ''
            }
        </div>
    )
}

export default TextAndDropdown
