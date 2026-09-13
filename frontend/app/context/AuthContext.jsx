import { createContext, useState } from "react";
import { login } from "../services/requests.js";
import { getToken, saveToken, removeToken, getUserId, saveUserId, removeUserId} from "../services/authStorage.js";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(getToken);
    const [userId, setUserId] = useState(getUserId);

    const authenticate = async (username, password) => {
        const data = await login(username, password);

        saveToken(data.token);
        saveUserId(data.userId);

        setToken(data.token);
        setUserId(data.userId);

        return data;
    };

    const logout = () => {
        removeToken();
        removeUserId();
        setToken(null);
        setUserId(null);
    };

    const isAuthenticated = Boolean(token);

    return (
        <AuthContext.Provider
            value={{
                token,
                userId,
                isAuthenticated,
                authenticate,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
