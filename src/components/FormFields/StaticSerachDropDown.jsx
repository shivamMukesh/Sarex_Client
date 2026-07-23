import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { triggerWhenOnChangeAndOnClick, updateOpen } from '../../redux/Slices/staticSearchDropdown';

const StaticSerachDropDown = ({options, lable, name, error, stateValue, setCountry, editable = false}) => {
    const dispatch = useDispatch();
    const searchDropdownItems = useSelector((state)=>state.feSearchDropdown);
    console.log("searchDropdownItems:",searchDropdownItems);
    const convertLowerCase = searchDropdownItems.search.toLowerCase();
    const [search, setSearch] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    const filteredOptions = options.filter((option)=>{
        return option.toLowerCase().startsWith(convertLowerCase)
        // return option.toLowerCase().includes(searchDropdownItems.search.toLowerCase())
    })

    return (
        <div className=' w-full flex flex-col gap-1'>
            <label htmlFor={name}>{lable}</label>
            <input
                id={name} 
                type='text'
                readOnly={editable}
                value={ stateValue || searchDropdownItems.search }
                placeholder='Select country'
                // onChange={(e)=>{
                //     setSearch(e.target.value);
                //     // setSelected(null);
                //     setCountry("")
                //     setIsOpen(true);
                // }}
                onChange={(e)=>{
                    dispatch(triggerWhenOnChangeAndOnClick({
                        search: e.target.value,
                        isOpen: true
                    }))
                    // setSearch(e.target.value);
                    // setSelected(null);
                    setCountry("")
                    // setIsOpen(true);
                }}
                // onClick={()=>setIsOpen(!isOpen)}
                onClick={()=>dispatch(updateOpen({
                    isOpen: !searchDropdownItems.isOpen
                }))}
                // onFocus={()=>setIsOpen(!isOpen)}
                className={`${error ? 'border border-red-500' : 'border border-gray-400' } px-4 py-2 bg-white`}
            />
            {
                (searchDropdownItems.isOpen && editable === false ) && (
                    <div className='relative w-full'>
                        <ul className={`absolute w-full ${searchDropdownItems.search.length > 0 ? 'max-h-48' : 'h-48' } bg-white overflow-y-scroll`}>
                            {
                                filteredOptions.length > 0 ? 
                                filteredOptions.map((item, index)=>{
                                    return (
                                        <li 
                                        key={index}
                                        // onClick={()=>{
                                        //     // setSelected(item);
                                        //     setCountry(item);
                                        //     setSearch('');
                                        //     setIsOpen(false);
                                        // }}
                                        onClick={()=>{
                                            dispatch(triggerWhenOnChangeAndOnClick({
                                                search: "",
                                                isOpen: false            
                                            }));
                                            // setSelected(item);
                                            setCountry(item);
                                            // setSearch('');
                                            // setIsOpen(false);
                                        }}
                                        
                                        className='py-1 px-5'
                                        >
                                            {item}
                                        </li>

                                    )
                                })
                                :
                                <li className='px-5'>No results found</li>
                            }
                        </ul>
                    </div>
                )
            }
        </div>
    )
}

export default StaticSerachDropDown
