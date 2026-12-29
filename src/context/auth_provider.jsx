import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./auth_context.js";
import { login as loginRequest } from "../service/auth_service.js";
import {
    clearSession,
    getAccessToken,
    getRole,
    setSession,
} from "../service/token_storage.js";

const getInitialUser = () => {
    const token = getAccessToken();
    if (!token) return null;
    return { role: getRole() };
};

export function AuthProvider({ children }) {
    const [user, setUser] = useState(getInitialUser);

    const login = useCallback(async (credentials) => {
        const data = await loginRequest(credentials);
        if (!data?.accessToken) {
            throw new Error("Invalid login response: missing access token");
        }
        setSession(data);
        setUser({ role: data.role ?? null });
        return data;
    }, []);

    const logout = useCallback(() => {
        clearSession();
        setUser(null);
    }, []);

    const value = useMemo(
        () => ({
            user,
            role: user?.role ?? null,
            isAuthenticated: Boolean(user),
            login,
            logout,
        }),
        [user, login, logout]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
