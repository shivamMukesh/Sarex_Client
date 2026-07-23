import React from 'react'
import logo from '../../assets/logo.png'
import Button from '../Button/Button'

function Header({heading, value, handleFunction, booleanForLogout}) {
    return (
		<div className='flex flex-row items-center justify-between gap-2 py-1'>
			<div className='flex flex-col md:flex-row items-center md:gap-2 py-1'>
				<img src={logo} className='w-12 h-12'></img>
				<h2 className='font-semibold italic text-xl lg:text-xl text-center md:py-1 text-primary  '>{heading}</h2>
			</div>
			<Button value={value} width='w-20' height="12" logout={booleanForLogout} onClick={handleFunction}/>
		</div>
    )
}

export default Header
