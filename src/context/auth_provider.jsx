import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "./auth_context.js";
import {
    loggedInUser,
    login as loginRequest,
} from "../service/auth_service.js";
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

    // Hydrate full user profile on reload when a session token already exists
    useEffect(() => {
        if (!getAccessToken()) return undefined;

        let cancelled = false;

        loggedInUser()
            .then((profile) => {
                if (!cancelled) {
                    setUser({
                        ...profile,
                        role: profile?.role ?? getRole() ?? null,
                    });
                }
            })
            .catch(() => {
                if (!cancelled) {
                    clearSession();
                    setUser(null);
                }
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const login = useCallback(async (credentials) => {
        const data = await loginRequest(credentials);
        if (!data?.accessToken) {
            throw new Error("Invalid login response: missing access token");
        }

        // Save token first so apiClient attaches Authorization: Bearer <token>
        setSession(data);

        try {
            const profile = await loggedInUser();
            const mergedUser = {
                ...profile,
                role: profile?.role ?? data.role ?? null,
            };
            setUser(mergedUser);
            return mergedUser;
        } catch (error) {
            clearSession();
            setUser(null);
            throw error;
        }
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
