import { CHOSEN_DATA, MOCK, SERVER } from "../config.js";
import mockData from "../mock/mockData.json";

const createRequestError = (status, message) => {
    const error = new Error(message);
    error.status = status;
    return error;
};

const getMockUser = (token) => {
    if (!token) {
        throw createRequestError(401, "Authentication required");
    }

    const user = mockData.find((user) => user.mockToken === token);

    if (!user) {
        throw createRequestError(403, "Invalid token");
    }

    return user;
};

export const login = async (username, password) => {
    if (CHOSEN_DATA === MOCK) {
        if (!username || !password) {
            throw createRequestError(400, "username and password are required");
        }

        const user = mockData.find((user) => user.username === username);

        if (!user || user.password !== password) {
            throw createRequestError(401, "Invalid credentials");
        }

        return {
            token: user.mockToken,
            userId: user.id,
        };
    }
    else {
        const response = await fetch(`${SERVER}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw createRequestError(response.status, data.message);
        }

        return data;
    }
};

export const getUserInfo = async (token) => {
    if (CHOSEN_DATA === MOCK) {
        const user = getMockUser(token);
        const runningData = user.runningData;

        const totalDistance = runningData
            .reduce((sum, session) => sum + session.distance, 0)
            .toFixed(1);

        const totalDuration = runningData
            .reduce((sum, session) => sum + session.duration, 0);

        return {
            profile: {
                ...user.userInfos,
                profilePicture: user.userInfos.profilePicture.replace(
                    "http://localhost:8000/images/",
                    "/images/profiles/"
                ),
            },
            statistics: {
                totalDistance,
                totalSessions: runningData.length,
                totalDuration,
            },
        };
    }
    else {
        const response = await fetch(`${SERVER}/user-info`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await response.json();

        if (!response.ok) {
            throw createRequestError(response.status, data.message);
        }

        return data;
    }
};

export const getUserActivity = async (token, startWeek, endWeek) => {
    if (CHOSEN_DATA === MOCK) {
        const user = getMockUser(token);

        if (!startWeek || !endWeek) {
            throw createRequestError(400, "startWeek and endWeek are required");
        }

        const startDate = new Date(startWeek);
        const endDate = new Date(endWeek);
        const now = new Date();

        return user.runningData
            .filter((session) => {
                const date = new Date(session.date);

                return date >= startDate && date <= endDate && date <= now;
            })
            .sort((a, b) => new Date(a.date) - new Date(b.date));
    }
    else {
        const response = await fetch(
            `${SERVER}/user-activity?startWeek=${startWeek}&endWeek=${endWeek}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw createRequestError(response.status, data.message);
        }

        return data;
    }
};
