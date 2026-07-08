import { getToken, removeToken, setToken, } from "./storage";

export const auth = {
    login(token: string) {
        setToken(token);
    },

    logout() {
        removeToken();
    },

    token() {
        return getToken();
    },

    isAuthenticated() {
        return !!getToken();
    },
};