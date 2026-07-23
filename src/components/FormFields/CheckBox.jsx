import React from 'react'

const CheckBox = React.memo(({value, setterFunction, name})=>{
  return (
    <div>
        <label>
            <input
                type='checkbox'
                checked={value}
                onChange={() => setterFunction(!value)}
            /> {name}
        </label>
    </div>
  )
});

export default CheckBox
