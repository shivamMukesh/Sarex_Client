import React, { useState, useContext } from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import dataImage from '../../assets/data.png'
import logo from '../../assets/sarex.png'
import CheckBox from '../../components/FormFields/CheckBox';
import SubmitButton from '../../components/FormFields/SubmitButton';
import Error from '../../components/Error';
import api from '../../api/axios';
import { authContext } from '../../App'
import Button from '../../components/Button/Button'
import { toast } from 'react-toastify'
import { addUserInformationAfterLogin } from '../../redux/Slices/userInformationSlice';
import { useDispatch } from "react-redux"

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const { userInfo, setUserInfo } = useContext(authContext);
    const [employeeCode, setEmployeeCode] = useState('');
    const [loginName, setLoginName ] = useState('');
    const [ loginPassword, setPassword ] = useState('');
    const [ showPassword, setShowPassword ] = useState(false);
    const [ remember, setRemember ] = useState(false); // if user clicks, token should be stored in local storage. otherwise it should be stored in session storage
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [ valueForButton, setValueForButton ] = useState("Sign in")

    const validate = () =>{
        // if(!employeeCode){ setError("Employee Code is required"); return false; }
        if(!loginName){ setError("Name is required"); return false; }
        if(!loginPassword){ setError("Password is required"); return false; }
        setError('');
        return true;
    }

    async function handleSubmit(e){
        e.preventDefault();
        setLoading(true);
        setValueForButton("Signing in")
        if(!validate()) return;
        console.log("login");
        
        setError('');
        try {
            const response = await api.post('/api/login',
                { loginName, loginPassword },
                { withCredentials: true }
            )
            console.log("response:",response.data);
            if(response.data.success){
                // localStorage.setItem('accessToken', response.data.accessToken);
                // localStorage.setItem('refreshToken', response.data.refreshToken);
                dispatch(addUserInformationAfterLogin({
                    employeeCode: response.data?.employeeCode,
                    employeeName: response.data?.employeeName,
                    message: response.data?.message,
                }))
                setUserInfo({
                    ...userInfo,
                    employeeCode: response.data.employeeCode,
                    employeeName: response.data.employeeName,
                    message: response.data.message,
                })
                toast(response.data.message, { autoClose: response.data.autoClose});
                setValueForButton("Sign in")
                navigate('/visit_entry');
            }
            // alert(response.data.message);
        } catch (error) {
            console.log("Error:",error);
            const status = error.response.status
            if( status === 401){
                setError(error.response.data.message)
                setValueForButton("Sign in")
            }else if (status === 429) {
                setError(error.response.data.message)
                setValueForButton("Sign in")
            }
        } finally {
            setLoading(false);
            setEmployeeCode("")
            setLoginName("")
            setPassword("")
            setShowPassword(false)
            setValueForButton("Sign in")
        }
    }

    function handleNavigate(){
        navigate('/')
    }

    return (
        <div className='w-screen h-screen flex justify-center items-center bg-gray-100 font-poppins'> 
            <div className='w-11/12 h-11/12 flex flex-col lg:flex-row'>
                <div className='lg:w-4/6'>
                    <img src={dataImage} className='w-full h-full' onClick={()=>navigate('/')}></img>
                </div>
                <div className='lg:w-2/6 h-auto bg-white justify-center items-center flex flex-col p-10 gap-6'>
                    <img src={logo} className='w-2/12 h-auto'></img>
                    <div>
                        {/* <h3 className='font-poppins font-semibold text-lg text-primary text-center'>{location.state?.page}</h3> */}
                        <h3 className='font-poppins font-semibold text-base md:text-lg'>
                            Welcome to Sarex. Kindly sign in to your account to proceed to the <span className='text-primary'>{location.state?.page?.toLowerCase()}</span>.
                        </h3>
                        {error && <Error message={error}/>}
                        <form onSubmit={handleSubmit}>
                            <div className='flex flex-col pt-5 gap-3'> 
                                {/* <div className='flex flex-col gap-1'>
                                    <label htmlFor='employeeCode'>Employee Code</label>
                                    <input 
                                        id='employeeCode'
                                        type='text'
                                        autoComplete='employeeCode'
                                        value={employeeCode}
                                        onChange={(e)=>setEmployeeCode(e.target.value)}
                                        aria-invalid={!!error}
                                        required
                                        className='border border-gray-200 rounded-xs ps-3 py-2' 
                                        />
                                </div> */}
                                <div className='flex flex-col gap-1'>
                                    <label htmlFor='name'>Login</label>
                                    <input 
                                        id='name'
                                        type='text'
                                        autoComplete='name'
                                        value={loginName}
                                        onChange={(e)=>setLoginName(e.target.value)}
                                        aria-invalid={!!error}
                                        required
                                        className='border border-gray-200 rounded-xs ps-3 py-2' 
                                        />
                                </div>
                                <div className='flex flex-col gap-1'>
                                    <label htmlFor='password'>Password</label>
                                    <input 
                                        id='password'
                                        type={ showPassword ? `text` : `password` }
                                        autoComplete="off" //autocomplete="off" to prevent the browser from suggesting or storing password values
                                        value={loginPassword}
                                        onChange={(e)=>setPassword(e.target.value)}
                                        aria-invalid={!!error}
                                        required
                                        className='border border-gray-200 rounded-xs ps-3 py-2' 
                                        />
                                </div>
                                {/* <div>
                                    <label>
                                        <input
                                            type='checkbox'
                                            checked={showPassword}
                                            onClick={() => setShowPassword(!showPassword)}
                                        /> Show Password
                                    </label>
                                </div> */}
                                <CheckBox value={showPassword} setterFunction={setShowPassword} name="Show Password" />
                                {/* <CheckBox value={remember} setterFunction={setRemember} name="Remember me" /> */}
                                {/* { error && <div>{error}</div> } */}
                                {/* <div>
                                    <button type='submit' disabled={loading} className='w-44 bg-primary text-white py-3 px-5'>
                                        { loading ? 'Signing In...' : 'Sign In' }
                                    </button>
                                </div> */}
                                <div className='grid grid-cols-2 gap-2'>
                                    <SubmitButton 
                                        nameForButton={valueForButton}
                                        value1="Sign in" 
                                        value2="Signing in..." 
                                        loadingValue={loading} 
                                        setterfunction={setLoading} 
                                        height='h-16'
                                    />
                                    <Button value="Back" back={true} onClick={handleNavigate}/>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
