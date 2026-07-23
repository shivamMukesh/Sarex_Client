import React, { Suspense, useState, createContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import AuthProvider from './context/AuthProvider'
import { ToastContainer, toast } from 'react-toastify';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

// import VisitEntry from "./components/VisitEntry";
// import Login from "./components/Login";

const Home = React.lazy(()=> import('./pages/Home'));
const Login = React.lazy(()=> import('./pages/login/Login'));
const VisitEntry = React.lazy(()=> import('./pages/VisitEntry'));
const UpdateVisitEntry = React.lazy(()=> import('./pages/UpdateVisitEntry'));
import { Provider } from "react-redux";
import { store } from "./redux/store";

export const authContext = createContext(null);
function App() {
	const [userInfo, setUserInfo] = useState({});
	const [ isThereNewCustomer, setNewCustomer ] = useState(false)
	return (
		<Provider store={store}>
			<BrowserRouter>
				<authContext.Provider value={{userInfo, setUserInfo, isThereNewCustomer, setNewCustomer}}>
					<LocalizationProvider dateAdapter={AdapterDayjs}>
						<Suspense fallback={<div>Loading...</div>}>
							<Routes>
								<Route path="/" element={<Home />}></Route>
								<Route path="/login" element={<Login />}></Route>
								<Route path="/visit_entry" element={<VisitEntry />}></Route>
								{/* <Route path="/sales_order" element={<VisitEntry />}></Route> */}
								<Route path="/update_visit_entry" element={<UpdateVisitEntry />}></Route>
							</Routes>
						</Suspense>
					</LocalizationProvider>
					<ToastContainer autoClose={1000} />
				</authContext.Provider>
			</BrowserRouter>
		</Provider>
	)
}

export default App