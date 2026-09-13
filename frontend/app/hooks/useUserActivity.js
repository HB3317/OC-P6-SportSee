import { useEffect, useState } from "react";
import { getUserActivity } from "../services/requests.js";
import { useAuth } from "./useAuth.js";

export const useUserActivity = (startWeek, endWeek) => {
    const { token } = useAuth();

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadActivity = async () => {
            try {
                setLoading(true);
                setError(null);

                const activity = await getUserActivity(
                    token,
                    startWeek,
                    endWeek
                );

                setData(activity);
            }
            catch (error) {
                setError(error);
            }
            finally {
                setLoading(false);
            }
        };

        loadActivity();
    }, [token, startWeek, endWeek]);

    return {
        data,
        loading,
        error,
    };
};
