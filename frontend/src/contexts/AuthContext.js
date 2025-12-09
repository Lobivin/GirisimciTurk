import React, { createContext, useState, useEffect, useCallback } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState(() => {
        const token = localStorage.getItem("token");
        if (!token) return { token: null, user: null, role: null };

        try {
            const decoded = jwtDecode(token);
            if (!decoded.exp || decoded.exp * 1000 < Date.now()) {
                localStorage.removeItem("token");
                return { token: null, user: null, role: null };
            }
            return { token, user: decoded.sub || null, role: decoded.role || null };
        } catch (error) {
            localStorage.removeItem("token");
            return { token: null, user: null, role: null };
        }
    });

    const isTokenExpired = (token) => {
        try {
            const decoded = jwtDecode(token);
            return !decoded.exp || decoded.exp * 1000 < Date.now();
        } catch (error) {
            return true;
        }
    };

    const logout = useCallback(() => {
        localStorage.removeItem("token");
        setAuth({ token: null, user: null, role: null });
    }, []);

    useEffect(() => {
        if (auth.token && isTokenExpired(auth.token)) {
            console.warn("Token has expired, exiting...");
            logout();
        }
    }, [auth.token, logout]);

    const login = useCallback((data) => {
        if (!data || !data.token) {
            console.error("Invalid input response:", data);
            return;
        }

        const { token, username, role } = data;

        if (isTokenExpired(token)) {
            console.error("Token has expired.");
            return;
        }

        try {
            const decoded = jwtDecode(token);
            localStorage.setItem("token", token);
            setAuth({ token, user: decoded.sub || username || null, role: decoded.role || role || null });

        } catch (error) {
            setAuth({ token: null, user: null, role: null });
        }
    }, []);

    return (
        <AuthContext.Provider value={{ auth, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
