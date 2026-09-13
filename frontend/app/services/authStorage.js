const TOKEN_KEY = "sportsee_token";
const USER_ID_KEY = "sportsee_user_id";

export const saveToken = (token) => {
    sessionStorage.setItem(TOKEN_KEY, token);
};

export const getToken = () => {
    return sessionStorage.getItem(TOKEN_KEY);
};

export const removeToken = () => {
    sessionStorage.removeItem(TOKEN_KEY);
};

export const saveUserId = (userId) => {
    sessionStorage.setItem(USER_ID_KEY, userId);
};

export const getUserId = () => {
    return sessionStorage.getItem(USER_ID_KEY);
};

export const removeUserId = () => {
    sessionStorage.removeItem(USER_ID_KEY);
};
