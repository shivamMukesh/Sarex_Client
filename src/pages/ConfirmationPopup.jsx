import React from 'react'
import Button from '../components/Button/Button';
import useBreakpoint from '../hooks/useBreakpoint';

function ConfirmationPopup({ values, handleFunction1, handleFunction3, action, handleFunction2 }) {
    console.log("values:",values);
    const utcTime = values.currentDateAndTime
    const date = new Date(utcTime)
    console.log("values c date & time:",date.toLocaleString());
    // console.log("values c date & time:",values.currentDateAndTime.toLocaleString('sv-IN'));
    const { mobile } = useBreakpoint()
    return (
        <div className=' fixed w-full h-screen inset-0 z-50 bg-white/40 backdrop-blur-sm flex items-center justify-center text-sm md:text-base'>
            <div className='w-11/12 md:w-8/12 lg:w-6/12 max-h-11/12 bg-white flex flex-col items-center justify-center rounded-lg px-4 py-10  overflow-y-auto'>
                <div className='w-full flex flex-col gap-1 py-4 overflow-y-auto'>
                    <h4 className=' text-black text-center text-base py-2'>The following details have been successfully submitted.</h4>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Transaction Number</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.transactionNumber}</p>
                    </div>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Employee Name</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.empName}</p>
                    </div>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Current Date and Time</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{date.toLocaleString()}</p>
                    </div>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Customer Visit Date</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.customerVisitDate.split("T")[0]}</p>
                    </div>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Visit Start Time</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.visitStartTime.split(":",2).join(":")}</p>
                    </div>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Visit End Time</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.visitEndTime.split(":",2).join(":")}</p>
                    </div>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Visit Type</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.visitType}</p>
                    </div>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Visit Contact Type</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.visitContactType}</p>
                    </div>
                    {
                        values?.customerName?.length > 0 &&
                        <div className='w-full flex justify-center gap-1'>
                            <p className='text-black w-3/12 '>Customer Name</p>
                            <span>:</span>
                            <p className='text-primary w-9/12'>{values.customerName}</p>
                        </div>
                    }
                    {
                        values?.contactPerson?.length > 0 &&
                        <div className='w-full flex justify-center gap-1'>
                            <p className='text-black w-3/12 '>Customer Person</p>
                            <span>:</span>
                            <p className='text-primary w-9/12'>{values.contactPerson}</p>
                        </div>
                    }
                    {
                        values?.newCustomerName.length > 0 && 
                        <div className='w-full flex justify-center gap-1'>
                            <p className='text-black w-3/12 '>New Customer Name</p>
                            <span>:</span>
                            <p className='text-primary w-9/12'>{values.newCustomerName}</p>
                        </div>
                    }
                    {
                        values?.newCustomerPerson.length > 0 &&
                        <div className='w-full flex justify-center gap-1'>
                            <p className='text-black w-3/12 '>New Customer Person</p>
                            <span>:</span>
                            <p className='text-primary w-9/12'>{values.newCustomerPerson}</p>
                        </div>
                    }
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Country</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.country}</p>
                    </div>
                    {
                        values?.region_Id.length > 0 &&
                        <div className='w-full flex justify-center gap-1'>
                            <p className='text-black w-3/12'>Region ID</p>
                            <span>:</span>
                            <p className='text-primary w-9/12'>{values.region_Id}</p>
                        </div>
                    }
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Visit Purpose Short</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.visitPurposeShort}</p>
                    </div>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12'>Visit Purpose In Detail</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.visitPurposeInDetail.replace(/~/g,'\n')}</p>
                    </div>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Visit Outcome Short</p>
                        <span>:</span>
                        <p className='text-primary w-9/12'>{values.visitOutcomeShort}</p>
                    </div>
                    <div className='w-full flex justify-center gap-1'>
                        <p className='text-black w-3/12 '>Visit Outcome In Detail</p>
                        <span>:</span>
                        <p className='text-primary w-9/12 ' >{values.visitOutcomeInDetail.replace(/~/g,'\n')}</p>
                    </div>
                </div>
                <div className='w-full flex gap-4'>
                    <Button value="Continue" onClick={handleFunction1} height={mobile  && 'h-10'}/>
                    {/* <Button value="Edit" onClick={handleFunction2}/> */}
                    <Button value="Exit" onClick={()=>handleFunction3()} height={mobile  && 'h-10'}/>
                </div>
                {/* <p className='text-black py-3'>{`Kindly click the proceed button below to ${action ? `update` : `submit`} this visit entry.`}</p> */}
            </div>
        </div>
    )
}

export default ConfirmationPopup
