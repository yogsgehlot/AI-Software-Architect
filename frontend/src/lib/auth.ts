import { getToken, removeToken, setToken, getRefreshToken, setRefreshToken, removeRefreshToken } from "./storage";

export const auth = {
    login(accessToken: string, refreshToken: string) {
        setToken(accessToken);
        setRefreshToken(refreshToken);
    },

    logout() {
        removeToken();
        removeRefreshToken();
    },

    token() {
        return getToken();
    },

    refreshToken() {
        return getRefreshToken();
    },

    isAuthenticated() {
        return !!getToken();
    },
};