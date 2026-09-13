import { useEffect, useState } from "react";

import { getUserInfo } from "../services/requests.js";
import { useAuth } from "./useAuth.js";

export const useUserInfo = () => {
    const { token } = useAuth();

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadUserInfo = async () => {
            try {
                setLoading(true);
                setError(null);

                const userInfo = await getUserInfo(token);

                setData(userInfo);
            }
            catch (error) {
                setError(error);
            }
            finally {
                setLoading(false);
            }
        };

        loadUserInfo();
    }, [token]);

    return {
        data,
        loading,
        error,
    };
};
