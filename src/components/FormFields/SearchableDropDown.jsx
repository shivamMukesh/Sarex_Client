import { AsyncPaginate } from 'react-select-async-paginate';

function SearchableDropDown({ 
    label, 
    value,
    name, 
    placeholder, 
    loadedOptions, 
    additional, 
    debounceTimeout = 0,
    handleCustomerName,
    error
}){
    return (
        <div className={`w-full flex flex-col  gap-1`}>
            {label && <label htmlFor={name}>{label}</label>}
            <AsyncPaginate 
                id={name}
                loadOptions={loadedOptions}
                placeholder={placeholder}
                value={value}
                additional={{page: additional}}
                debounceTimeout={debounceTimeout}
                defaultValue={true}
                onChange={handleCustomerName}
                styles={{
                    control: (base)=>({
                        ...base,
                        borderRadius: 0 // outer input box
                    })
                }}
            />
            {
                error ? 
                    <p className='text-red-500 text-xs'>{error}</p>
                : ''
            }
        </div>
    )
}

export default SearchableDropDown;