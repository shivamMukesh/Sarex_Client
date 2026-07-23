import { useState } from "react";
import AuthContext from "./AuthContext";

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    console.log("children:",children);
        
    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                children
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
