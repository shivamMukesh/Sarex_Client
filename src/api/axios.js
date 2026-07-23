import axios from 'axios';

const api = axios.create({   
    baseURL: import.meta.env.VITE_API_SERVER_URL,
    withCredentials: true,  // REQUIRED for refresh token cookie
})

api.interceptors.response.use(
    response => {
        console.log("interceptors.response:",response);
        return response
    },
    async error => {
        console.log("interceptors.error:",error);
        if(error.response){
            const originalRequest = error.config;
            // Check for 401 Unauthorized
                // if(
                //     (
                //         error.response?.status === 401 
                //         &&
                //         (
                //             error.response?.data.message === "You are not authenticated" 
                //             ||
                //             error.response?.data.message === "Refresh token not found"
                //         )
                //     )
                //         &&
                //     !originalRequest._retry
                // ){
                //     originalRequest._retry = true;  // Prevent infinite loop (_retry flag)
                //     console.log("if")
                //     try {
                //         await api.get('/api/refresh_token'); // Call refresh token API
                //         return api(originalRequest) // Retry the original API request
                //     } catch (error) {
                //         console.log("interceptors error:",error);
                        
                //         // window.location.href = "/"
                //     }
                // }

                console.log("error.response?.data.login:",error.response?.data.login);
                
                if(
                    (
                        error.response?.status === 401 
                        &&
                        error.response?.data.isUserLogin === false
                    )
                        &&
                    !originalRequest._retry
                ){
                    originalRequest._retry = true;  // Prevent infinite loop (_retry flag)
                    console.log("error from interceptor response")
                    try {
                        await api.get('/api/refresh_token'); // Call refresh token API
                        return api(originalRequest) // Retry the original API request
                    } catch (refreshError) {
                        console.log("interceptors error:",refreshError);
                        
                        // window.location.href = "/"
                    }
                }
            console.log("else");
        }else if(error.request){
            // Request was made but no response
            console.log("No Response from server:", error.request);
        }else{
            // Something else happened
            console.log("Error:", error.message);
        }
    
        
        return Promise.reject(error); // If error is NOT 401, Let frontend handle them normally
    }
)

export default api;