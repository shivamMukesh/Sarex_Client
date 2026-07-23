import React from 'react'

function SubmitButton({nameForButton, value1, value2, loadingValue, setterfunction, width, height}) {
	// console.log(`${value1}, ${value2}, ${loadingValue}, ${setterfunction}`);
  return (
    <div className={`${ width ? width : `w-full` } ${ height ? height : `h-10` }`}>
        <button type='submit' disabled={loadingValue} className={`w-full ${height} bg-primary text-white text-lg cursor-pointer`}
            // onClick={()=>{
            //     setterfunction(true);
            // }}
        >
            {/* { loadingValue ? value2 : value1 } */}
            {nameForButton}
        </button>
    </div>
  )
}

export default SubmitButton
