import React, { useContext } from 'react'
import Button from '../components/Button/Button'
import useBreakpoint from '../hooks/useBreakpoint'

// function Popup({ setNewCustomer, handleFunction1, handleFunction2, handleFunction3, value, openPopupForSave }) {
//     return (
//         <div className='fixed inset-0 z-50 flex items-center justify-center '>
//             <div className='absolute inset-0 bg-white/40 backdrop-blur-xs flex items-center justify-center'>

//                 <div className='w-5/12 bg-white px-10 py-10 flex flex-col gap-10'>
//                     <p>{value}</p>
//                     <div className='grid grid-cols-2 gap-5'>
//                         {
//                             value === "The specified customer name was not found in our records. Please proceed to add a new customer."
//                             ? 
//                             /* The below button is used to add new customer and new customer person */
//                             <Button 
//                                 onClick={handleFunction1} 
//                                 value='Proceed'
//                             /> : openPopupForSave ?
//                             /* The below button is used to submit visit entry form*/
//                             <Button 
//                                 onClick={handleFunction1} 
//                                 value='Proceed'
//                             /> : 
//                             /* The below button is used to logout*/
//                             <Button 
//                                 onClick={handleFunction1} 
//                                 value='Proceed'
//                             />
//                         }
//                         {
//                             openPopupForSave ? 
//                             <Button 
//                                 onClick={handleFunction3} 
//                                 value='Edit'
//                             />
//                             :
//                             <Button 
//                                 onClick={handleFunction2} 
//                                 value='Cancel'
//                             />
//                         }
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

function Popup({ setNewCustomer, handleFunction1, handleFunction2, value, openPopupForSave }) {
    const { mobile, tablet, desktop } = useBreakpoint();
    console.log("mobile, tablet, desktop:", mobile, tablet, desktop);
    
    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center '>
            <div className='absolute inset-0 bg-white/40 backdrop-blur-xs flex items-center justify-center'>

                <div className='w-9/12 lg:w-5/12 bg-white px-5 lg:px-10 py-5 lg:py-10 flex flex-col gap-10'>
                    <p>{value}</p>
                    <div className='grid grid-cols-2 gap-5'>
                        <Button 
                            onClick={handleFunction1} 
                            value='Proceed'
                            height={mobile  && 'h-10'}
                        />
                        {
                            openPopupForSave ?
                            <Button 
                                onClick={handleFunction2} 
                                value='Edit'
                                height={mobile  && 'h-10'}
                            /> 
                            :
                            <Button 
                                onClick={handleFunction2} 
                                value='Cancel'
                                height={mobile  && 'h-10'}
                            /> 
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Popup
