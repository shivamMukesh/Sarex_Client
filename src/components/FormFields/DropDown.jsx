import React from 'react'

function DropDown({
    name,
    label,
    stateValue,
    setterFunction,
    options = [],
    option1 = [],
    placeholder,
    width,
    colSpan,
    disable = false,
    error
}) {
    console.log("disable:",disable);
    
    return (
        <div className={`w-full flex flex-col  gap-1 ${colSpan ? colSpan : ``}`}>
        {/* <div className='flex flex-row items-center gap-1'> */}
            {label && <label htmlFor={name}>{label}</label>}
            <select 
                id={name}
                name={name}
                value={stateValue}
                onChange={setterFunction}
                className={` ${error ? 'border border-red-500' : 'border border-gray-400' } bg-white px-4 py-2  ${ disable ? `cursor-not-allowed text-gray-400` : `text-primary` }`}
                disabled={disable}
            >
                <option value="">{placeholder}</option>
                {console.log("stateValue:",stateValue)}
                
                {
                    options && options.map((item, ind)=>{
                        return <option 
                            key={ind} 
                            value={`${(options.length > 0 && option1.length > 0) ? 
                                `${item} - ${option1[ind]}` : item
                            }`} 
                            className=' border border-gray-400'
                        >
                            {
                                (options.length > 0 && option1.length > 0) ? 
                                `${item} - ${option1[ind]}` : item
                            }
                        </option>
                    })
                }
            </select>
            {
                error ? 
                    <p className='text-red-500 text-xs'>{error}</p>
                : ''
            }
        </div>
    )
}

export default DropDown
