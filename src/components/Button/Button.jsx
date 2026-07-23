import React from 'react';
import { TiArrowBack } from "react-icons/ti"; //back
import { RiLogoutCircleRLine } from "react-icons/ri"; // logout

function Button({value, back, onClick, width, logout, height}) {
    console.log("height:",height);
    
    return (
        <div className={`${ width ? width : `w-full` } ${height ? height : `h-16`} font-poppins`}>
            <button 
                type='button'
                className={`w-full ${height ? height : `h-full`}  ${ back ? `flex flex-col items-center justify-center` : logout ? `flex flex-row items-center justify-center gap-1 p-2` : `` } bg-primary text-white cursor-pointer`}
                onClick={()=>onClick()}
            >
                {
                    back ?
                    <span><TiArrowBack /></span>
                    : logout ?
                    <span><RiLogoutCircleRLine /></span>
                    : ''
                }
                {value}
            </button>
        </div>
    )
}

export default Button
