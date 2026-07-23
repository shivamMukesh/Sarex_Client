import React from 'react'

function DateField({inputReference, max, name, label, stateValue, setterFunction}) {
    return (
        <div className='flex flex-col gap-1 '>
        {/* <div className='flex flex-row items-center gap-1'> */}
            <label htmlFor={name}>{label}</label>
            {
                inputReference ? 
                    <input
                        ref={inputReference}
                        max={max}
                        id={name}
                        name={name}
                        type='date'
                        value={stateValue}
                        onChange={(e)=> {
                            console.log("e.target.value:",e.target.value);
                            setterFunction(e.target.value);
                        }}
                        required
                        className='border border-gray-400 bg-white px-4 py-2 text-primary'
                    />
                :
                    <input
                        id={name}
                        name={name}
                        type='date'
                        value={stateValue}
                        onChange={(e)=> {
                            console.log("e.target.value:",e.target.value);
                            setterFunction(e.target.value);
                        }}
                        required
                        className='border border-gray-400 bg-white px-4 py-2 text-primary'
                    />
            }
        </div>
    )
}

export default DateField
