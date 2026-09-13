import { useEffect, useState } from "react";
import { getUserActivity, getUserInfo } from "../services/requests.js";
import { useAuth } from "./useAuth.js";

const getToday = () => {
    const date = new Date();

    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const countRestDays = (createdAt, activity) => {
    const startDate = new Date(`${createdAt}T00:00:00`);
    const today = new Date();
    const totalDays = Math.floor((today - startDate) / 86400000) + 1;
    const activeDays = new Set(activity.map((session) => session.date)).size;

    return Math.max(totalDays - activeDays, 0);
};

export const useProfileData = () => {
    const { token } = useAuth();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadProfile = async () => {
            try {
                setLoading(true);
                setError(null);

                const userInfo = await getUserInfo(token);
                const createdAt = userInfo.profile.createdAt;
                const activity = await getUserActivity(token, createdAt, getToday());

                const totalCalories = activity.reduce(
                    (sum, session) => sum + (session.caloriesBurned ?? 0),
                    0
                );

                setData({
                    profile: userInfo.profile,
                    statistics: {
                        ...userInfo.statistics,
                        totalCalories,
                        restDays: countRestDays(createdAt, activity),
                    },
                });
            }
            catch (error) {
                setError(error);
            }
            finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, [token]);

    return { data, loading, error };
};
