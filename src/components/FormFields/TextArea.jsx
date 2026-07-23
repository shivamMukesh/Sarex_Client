import React, { useRef } from 'react'

function TextArea({ name, label, stateValue, setterFunction, placeholder = '', colspan, error }) {
    const ref = useRef()
    return (
        <div className={`w-full flex flex-col gap-1 ${colspan ? colspan : ''}`}>
            {label && <label htmlFor={name}>{label}</label>}
            <textarea 
                id={name}
                name={name}
                type="text"
                ref={ref}
                value={stateValue}
                onChange={(e)=>{ setterFunction && setterFunction(e.target.value)}}
                placeholder={placeholder}
                required
                className={`${ error ? 'border border-red-500' : 'border border-gray-400' }  bg-white w-auto px-4 py-2 text-primary`}
                rows={3}
            />
            {
                error ? 
                    <p className='text-red-500 text-xs'>{error}</p>
                : ''
            }
        </div>
    )
}

export default TextArea

