import React from 'react'

function TextField({ name, label, stateValue, setterFunction, placeholder = '', fetchOptions, error }) {
    return (
        <div className='w-full flex flex-col gap-1'>
        {/* <div className='flex flex-row items-center gap-1'> */}
            {label && <label htmlFor={name}>{label}</label>}
            <input 
                id={name}
                name={name}
                type="text"
                value={stateValue}
                onChange={(e)=>{ 
                    setterFunction && setterFunction(e.target.value)
                    fetchOptions(e.target.value);
                }}
                placeholder={placeholder}
                required
                className='border border-gray-400 bg-white px-4 py-2 text-primary'
            />
            {
                error ?
                <p className={` text-red-500 text-xs`}>{error}</p>
                : ''
            }
        </div>
    )
}

export default TextField

