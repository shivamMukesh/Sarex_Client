import React from 'react'

function DateTime({name, label, stateValue, setterFunction}) {
    return (
		<div className='flex flex-col gap-1 '>
		{/* <div className='flex flex-row items-center gap-1'> */}
			<label htmlFor={name}>{label}</label>
			<input
				id={name}
				name={name}
				type='datetime-local'
				value={stateValue}
				onChange={(e)=> setterFunction(e.target.value)}
				required
				className='border border-gray-400 bg-white px-4 py-2 text-primary'
			/>
		</div>
    )
}

export default DateTime
