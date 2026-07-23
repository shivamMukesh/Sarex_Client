import AuthContext from '../context/AuthContext';
import api from '../api/axios';
import axios from 'axios'

async function Auth(){
    const result = await api.get(`/api/isAuthenticate`, {
        withCredentials: true
    });
    return result.data;
}

async function logout(){
    console.log("true......");
    
    // const result = await axios.post(`${import.meta.env.VITE_API_SERVER_URL}/api/logout`, {
        //     withCredentials: true
        // })
    try {
        const result = await api.post(`/api/logout`,
            {},
            {
                withCredentials: true
            }
        )
        console.log("result:",result);
        return result;
    } catch (error) {
        console.log("Auth error:", error)
    }
}

export { Auth, logout }
