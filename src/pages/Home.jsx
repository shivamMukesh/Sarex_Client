import React from 'react'
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png'
import visitEntry from '../assets/visit_entry(2).png'
import salesOrder from '../assets/sales_order(2).png'


function Home() {
    const isMobileScreen = window.innerWidth <= 768;
    console.log("isMobileScreen:",isMobileScreen);
    const navigate = useNavigate();
    return (
        <div className='min-h-screen bg-white font-poppins flex flex-col justify-center items-center gap-10 w-screen'>
            <div className='flex flex-col items-center'>
                <img src={logo} className='w-20 h-auto'></img>
                <h3 className='text-2xl font-semibold'>Sarex</h3>
                <p>Sarex stands for quality products!</p>
            </div>
            <div className='w-10/12 flex flex-col gap-5 md:flex-row md:gap-0 justify-center items-center'>
                <div className='w-6/12 flex flex-col items-center' >
                    <img src={visitEntry} className='md:w-5/12 h-auto transition-transform duration-300 hover:scale-110 cursor-pointer' onClick={()=>{ navigate('/login',{ state: { page: "Visit Entry" }})}}></img>
                    {/* <h3>Visit Entry</h3> */}
                </div>
                <div className='w-6/12 flex flex-col items-center' >
                    <img src={salesOrder} className='md:w-5/12 h-auto transition-transform duration-300 hover:scale-110 cursor-pointer' onClick={()=>{ navigate('/login',{ state: { page: "Sales Order" }})}}></img>
                    {/* <h3>Sales Order</h3> */}
                </div>
            </div>
        </div>
    )
}

export default Home
